use std::collections::HashMap;
use std::sync::Arc;
use std::time::{ Duration, SystemTime, UNIX_EPOCH };

use anyhow::{ Context, Result };
use futures_util::{ SinkExt, StreamExt };
use rust_decimal::Decimal;
use serde::{ Deserialize, Serialize };
use tokio::sync::RwLock;
use tokio::time::interval;
use tokio_postgres::{ Client, NoTls };
use tokio_tungstenite::{ connect_async, tungstenite::Message };

#[derive(Debug, Deserialize)]
struct SymbolInfo {
    symbol: String,
}

#[derive(Debug, Deserialize)]
struct ExchangeInfo {
    symbols: Vec<SymbolInfo>,
}

#[derive(Debug, Deserialize)]
struct AggTrade {
    #[serde(rename = "e")]
    event_type: String,
    #[serde(rename = "E")]
    event_time: i64,
    #[serde(rename = "s")]
    symbol: String,
    #[serde(rename = "p")]
    price: String,
    #[serde(rename = "q")]
    quantity: String,
    #[serde(rename = "T")]
    trade_time: i64,
    #[serde(rename = "m")]
    market_maker: bool,
}

#[derive(Debug, Deserialize)]
struct StreamMessage {
    stream: String,
    data: AggTrade,
}

#[derive(Debug, Clone)]
struct Trade {
    price: Decimal,
    quantity: Decimal,
    time: SystemTime,
}

#[derive(Debug)]
struct Candle {
    open: Decimal,
    high: Decimal,
    low: Decimal,
    close: Decimal,
    volume: Decimal,
}

type TradesMap = Arc<RwLock<HashMap<String, Vec<Trade>>>>;

const EXCHANGE_ID: i16 = 1; // Binance Futures
const AGGREGATION_INTERVAL: Duration = Duration::from_secs(20);

#[tokio::main]
async fn main() -> Result<()> {
    // Fetch symbols from Binance API
    let symbols = fetch_symbols().await?;
    println!("Using {} symbols", symbols.len());

    // Create WebSocket stream URLs
    let streams: Vec<String> = symbols
        .iter()
        .map(|symbol| format!("{}@aggTrade", symbol.to_lowercase()))
        .collect();

    // Initialize database connection
    let (client, connection) = tokio_postgres
        ::connect(
            "host=localhost user=postgres password=123 dbname=tradify sslmode=disable",
            NoTls
        ).await
        .context("Failed to connect to database")?;

    // Spawn connection task
    tokio::spawn(async move {
        if let Err(e) = connection.await {
            eprintln!("Database connection error: {}", e);
        }
    });

    // Test database connection
    let greeting: String = client.query_one("SELECT 'Hello, world!'", &[]).await?.get(0);
    println!("{}", greeting);

    // Shared state for trades
    let trades_by_symbol: TradesMap = Arc::new(RwLock::new(HashMap::new()));

    // Clone for background tasks
    let trades_clone = Arc::clone(&trades_by_symbol);
    let client_arc = Arc::new(client);
    let client_clone = Arc::clone(&client_arc);

    // Start aggregation processor
    tokio::spawn(async move {
        if let Err(e) = process_aggregated_trades(client_clone, trades_clone).await {
            eprintln!("Aggregation processor error: {}", e);
        }
    });

    // Connect to WebSocket
    let ws_url = format!("wss://fstream.binance.com/stream?streams={}", streams.join("/"));

    connect_to_websocket(&ws_url, trades_by_symbol).await?;

    Ok(())
}

async fn fetch_symbols() -> Result<Vec<String>> {
    let response = reqwest
        ::get("https://fapi.binance.com/fapi/v1/exchangeInfo").await
        .context("Failed to fetch exchange info")?;

    let exchange_info: ExchangeInfo = response
        .json().await
        .context("Failed to parse exchange info JSON")?;

    Ok(
        exchange_info.symbols
            .into_iter()
            .map(|s| s.symbol)
            .collect()
    )
}

async fn connect_to_websocket(ws_url: &str, trades_by_symbol: TradesMap) -> Result<()> {
    let (ws_stream, _) = connect_async(ws_url).await.context("Failed to connect to WebSocket")?;

    let (mut _write, mut read) = ws_stream.split();

    while let Some(message) = read.next().await {
        match message {
            Ok(Message::Text(text)) => {
                if let Err(e) = handle_websocket_message(&text, &trades_by_symbol).await {
                    eprintln!("Error handling message: {}", e);
                }
            }
            Ok(Message::Close(_)) => {
                println!("WebSocket connection closed");
                break;
            }
            Err(e) => {
                eprintln!("WebSocket error: {}", e);
                break;
            }
            _ => {}
        }
    }

    Ok(())
}

async fn handle_websocket_message(text: &str, trades_by_symbol: &TradesMap) -> Result<()> {
    let stream_message: StreamMessage = serde_json
        ::from_str(text)
        .context("Failed to parse stream message")?;

    let price = stream_message.data.price.parse::<Decimal>().context("Failed to parse price")?;
    let quantity = stream_message.data.quantity
        .parse::<Decimal>()
        .context("Failed to parse quantity")?;

    let trade = Trade {
        price,
        quantity,
        time: UNIX_EPOCH + Duration::from_millis(stream_message.data.trade_time as u64),
    };

    let mut trades = trades_by_symbol.write().await;
    trades.entry(stream_message.data.symbol.clone()).or_insert_with(Vec::new).push(trade);

    Ok(())
}

async fn process_aggregated_trades(client: Arc<Client>, trades_by_symbol: TradesMap) -> Result<()> {
    let mut interval_timer = interval(AGGREGATION_INTERVAL);

    loop {
        interval_timer.tick().await;

        // Take snapshot of current trades and clear the original
        let mut trades = trades_by_symbol.write().await;
        let current_trades = std::mem::take(&mut *trades);
        drop(trades);

        if current_trades.is_empty() {
            continue;
        }

        // Process each symbol's trades
        for (symbol, symbol_trades) in current_trades {
            if symbol_trades.is_empty() {
                continue;
            }

            // Group trades by second
            let mut candles_by_second: HashMap<i64, Vec<Trade>> = HashMap::new();

            for trade in symbol_trades {
                let second = trade.time
                    .duration_since(UNIX_EPOCH)
                    .unwrap_or_default()
                    .as_secs() as i64;
                candles_by_second.entry(second).or_insert_with(Vec::new).push(trade);
            }

            // Create candles and insert into database
            for (timestamp, trades_in_second) in candles_by_second {
                if trades_in_second.is_empty() {
                    continue;
                }

                let candle = create_candle_from_trades(&trades_in_second);

                if let Err(e) = insert_candle(&client, &symbol, timestamp, &candle).await {
                    eprintln!("Failed to insert candle for {} at {}:\n{:#?}", symbol, timestamp, e);
                }
            }
        }
    }
}

fn create_candle_from_trades(trades: &[Trade]) -> Candle {
    let first_trade = &trades[0];
    let last_trade = &trades[trades.len() - 1];

    let mut high = first_trade.price;
    let mut low = first_trade.price;
    let mut volume = Decimal::ZERO;

    for trade in trades {
        if trade.price > high {
            high = trade.price;
        }
        if trade.price < low {
            low = trade.price;
        }
        volume += trade.quantity;
    }

    Candle {
        open: first_trade.price,
        high,
        low,
        close: last_trade.price,
        volume,
    }
}

async fn insert_candle(
    client: &Client,
    symbol: &str,
    timestamp: i64,
    candle: &Candle
) -> Result<()> {
    client
        .execute(
            "INSERT INTO klines (eid, symbol, time, open, high, low, close, turnover) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)",
            &[
                &EXCHANGE_ID,
                &symbol,
                &timestamp,
                &candle.open,
                &candle.high,
                &candle.low,
                &candle.close,
                &candle.volume,
            ]
        ).await
        .context("Failed to insert candle into database")?;

    Ok(())
}
