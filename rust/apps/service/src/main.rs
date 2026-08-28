use tracing::{ error, info, warn };
use chrono::Utc;
use hex::encode;
use reqwest::Client;
use hmac_sha256::HMAC;
use serde::{ Deserialize, Serialize };
use futures::{ stream::{ FuturesUnordered, StreamExt } };

use serde_json::to_writer_pretty;
use std::{ fs::File, io::BufWriter, collections::{ HashSet } };
use std::collections::HashMap;
use rust_decimal::Decimal;
use rust_decimal::prelude::{ FromPrimitive, ToPrimitive };

mod config;

#[tokio::main]
async fn main() {
    let app = config::App {
        pool: build::init(),
        http: Client::new(),
    };

    let db = app.pool.get().await.unwrap();

    let rows = db
        .query(
            "
            SELECT id, uid, public, secret
            FROM keys
            WHERE loaded = 0
            ",
            &[]
        ).await
        .unwrap();

    for row in rows {
        let kid: i32 = row.get(0);
        let uid: i32 = row.get(1);
        let public: String = row.get(2);
        let secret: String = row.get(3);

        info!("start load kid: {}", kid);

        let now = Utc::now().timestamp_millis();

        let query = format!("fromId=0&limit=1000&recvWindow=60000&timestamp={}", now);

        let resp = app.http
            .get(
                format!(
                    "https://fapi.binance.com/fapi/v1/userTrades?{}&signature={}",
                    query,
                    encode(HMAC::mac(query.as_bytes(), secret.as_bytes()))
                )
            )
            .header("X-MBX-APIKEY", &public)
            .send().await
            .unwrap();

        if !resp.status().is_success() {
            if let Ok(err) = resp.json::<Error>().await {
                error!("[Binance Futures] code={} msg={}", err.code, err.msg);
            }
            continue;
        }

        let mut raws: Vec<Raw> = resp.json().await.unwrap();

        if raws.len() == 1000 {
            let mut pending = Vec::new();

            let mut time = raws.last().unwrap().time;

            while time < now {
                let end = (time + 7 * 24 * 60 * 60 * 1000).min(now);
                pending.push((time, end));
                time = end;
            }

            while !pending.is_empty() {
                let batch = std::mem::take(&mut pending);

                let mut futures = FuturesUnordered::new();

                for (start, end) in batch {
                    let public = public.clone();
                    let secret = secret.clone();
                    let http = app.http.clone();

                    futures.push(async move {
                        let query = format!(
                            "startTime={}&endTime={}&limit=1000&timestamp={}",
                            start,
                            end,
                            Utc::now().timestamp_millis()
                        );

                        let resp = http
                            .get(
                                format!(
                                    "https://fapi.binance.com/fapi/v1/userTrades?{}&signature={}",
                                    query,
                                    encode(HMAC::mac(query.as_bytes(), secret.as_bytes()))
                                )
                            )
                            .header("X-MBX-APIKEY", &public)
                            .send().await?;

                        let json: Vec<Raw> = resp.json().await?;
                        Ok::<_, reqwest::Error>((start, end, json))
                    });
                }

                while let Some(res) = futures.next().await {
                    let (_start, end, json) = res.unwrap();

                    warn!("{}", json.len());

                    if json.len() == 1000 {
                        let time = json.last().unwrap().time;

                        if time < end {
                            pending.push((time, end));
                        }
                    }

                    raws.extend(json);
                }
            }
        }

        info!("end load kid: {}; fills: {}", kid, raws.len());

        let mut fills = Vec::with_capacity(raws.len());

        for raw in raws {
            fills.push(Fill {
                id: raw.id,
                order_id: raw.order_id,
                time: raw.time,
                symbol: raw.symbol,
                buy: raw.side == "BUY",
                price: raw.price.parse().unwrap(),
                pnl: raw.realized_pnl.parse().unwrap(),
                qty: raw.qty.parse().unwrap(),
                commission: raw.commission.parse().unwrap(),
            });
        }

        db.execute("UPDATE keys SET sync = $1 WHERE id = $2", &[&now, &kid]).await.unwrap();

        to_writer_pretty(
            BufWriter::new(File::create("apps/backend/src/debug/fills.json").unwrap()),
            &fills
        ).unwrap();

        // let mut uniq = HashSet::new();

        // fills.retain(|f| uniq.insert((f.symbol.clone(), f.id)));

        // fills.sort_by(|a, b| { a.time.cmp(&b.time).then_with(|| a.id.cmp(&b.id)) });

        // let mut grouped = HashMap::<String, Vec<Fill>>::new();

        // for fill in fills.iter().cloned() {
        //     grouped.entry(fill.symbol).or_default().push(fill);
        // }

        // let mut trades = Vec::<Trade>::new();

        // for (symbol, fills) in grouped {
        //     let mut current: Option<Open> = None;

        //     for fill in fills {
        //         let fill_qty = Decimal::from_f64(fill.qty).unwrap();

        //         match current.as_mut() {
        //             None => {
        //                 current = Some(Open {
        //                     fills: vec![fill.clone()],
        //                     long: fill.buy,
        //                     qty: fill_qty,
        //                     entry_time: fill.time,
        //                     pnl: fill.pnl,
        //                     volume: fill.price * fill.qty,
        //                     commission: fill.commission,
        //                     entry_cost: fill.price * fill.qty,
        //                     exit_cost: 0.0,
        //                 });
        //             }

        //             Some(open) => {
        //                 let increasing = fill.buy == open.long;

        //                 if increasing {
        //                     open.qty += fill_qty;
        //                     open.pnl += fill.pnl;
        //                     open.volume += fill.price * fill.qty;
        //                     open.commission += fill.commission;
        //                     open.entry_cost += fill.price * fill.qty;
        //                     open.fills.push(fill.clone());
        //                 } else {
        //                     let old_qty = open.qty;

        //                     open.qty -= fill_qty;

        //                     if open.qty > Decimal::ZERO {
        //                         open.pnl += fill.pnl;
        //                         open.volume += fill.price * fill.qty;
        //                         open.commission += fill.commission;
        //                         open.exit_cost += fill.price * fill.qty;
        //                         open.fills.push(fill.clone());
        //                     } else if open.qty.is_zero() {
        //                         open.pnl += fill.pnl;
        //                         open.volume += fill.price * fill.qty;
        //                         open.commission += fill.commission;
        //                         open.exit_cost += fill.price * fill.qty;
        //                         open.fills.push(fill.clone());

        //                         let quantity = open.fills
        //                             .iter()
        //                             .filter(|f| f.buy == open.long)
        //                             .map(|f| f.qty)
        //                             .sum::<f64>();

        //                         trades.push(Trade {
        //                             uid,
        //                             kid,
        //                             eid: 0,
        //                             symbol,
        //                             entry_time: open.entry_time,
        //                             exit_time: fill.time,
        //                             long: open.long,
        //                             entry_price: normalize(open.entry_cost / quantity),
        //                             exit_price: normalize(open.exit_cost / quantity),
        //                             pnl: normalize(open.pnl),
        //                             volume: normalize(open.volume),
        //                             quantity: normalize(quantity),
        //                             commission: normalize(open.commission),
        //                             fills: std::mem::take(&mut open.fills),
        //                         });

        //                         current = None;
        //                     } else {
        //                         let closing_qty = old_qty;
        //                         let opening_qty = fill_qty - closing_qty;

        //                         let mut close_fill = fill.clone();

        //                         close_fill.qty = closing_qty.to_f64().unwrap();

        //                         let mut open_fill = fill.clone();

        //                         open_fill.qty = opening_qty.to_f64().unwrap();

        //                         open_fill.pnl = 0.0;
        //                         open_fill.commission = 0.0;
        //                         open.pnl += close_fill.pnl;
        //                         open.volume += close_fill.price * close_fill.qty;
        //                         open.commission += close_fill.commission;
        //                         open.exit_cost += close_fill.price * close_fill.qty;
        //                         open.fills.push(close_fill);

        //                         let quantity = open.fills
        //                             .iter()
        //                             .filter(|f| f.buy == open.long)
        //                             .map(|f| f.qty)
        //                             .sum::<f64>();

        //                         trades.push(Trade {
        //                             uid,
        //                             kid,
        //                             eid: 0,
        //                             symbol,
        //                             entry_time: open.entry_time,
        //                             exit_time: fill.time,
        //                             long: open.long,
        //                             entry_price: normalize(open.entry_cost / quantity),
        //                             exit_price: normalize(open.exit_cost / quantity),
        //                             pnl: normalize(open.pnl),
        //                             volume: normalize(open.volume),
        //                             quantity: normalize(quantity),
        //                             commission: normalize(open.commission),
        //                             fills: std::mem::take(&mut open.fills),
        //                         });

        //                         current = Some(Open {
        //                             fills: vec![open_fill.clone()],
        //                             long: open_fill.buy,
        //                             qty: opening_qty,
        //                             entry_time: open_fill.time,
        //                             pnl: 0.0,
        //                             volume: open_fill.price * open_fill.qty,
        //                             commission: 0.0,
        //                             entry_cost: open_fill.price * open_fill.qty,
        //                             exit_cost: 0.0,
        //                         });
        //                     }
        //                 }
        //             }
        //         }
        //     }
        // }

        // trades.sort_by(|a, b| a.exit_time.cmp(&b.exit_time));

        // to_writer_pretty(
        //     BufWriter::new(File::create("apps/backend/src/debug/trades.json").unwrap()),
        //     &trades
        // ).unwrap();

        // let tx = db.transaction().await.unwrap();

        // let mut trade_uids = Vec::with_capacity(trades.len());
        // let mut trade_kids = Vec::with_capacity(trades.len());
        // let mut trade_eids = Vec::with_capacity(trades.len());
        // let mut trade_symbols = Vec::with_capacity(trades.len());
        // let mut entry_times = Vec::with_capacity(trades.len());
        // let mut exit_times = Vec::with_capacity(trades.len());
        // let mut longs = Vec::with_capacity(trades.len());
        // let mut entry_prices = Vec::with_capacity(trades.len());
        // let mut exit_prices = Vec::with_capacity(trades.len());
        // let mut pnls = Vec::with_capacity(trades.len());
        // let mut volumes = Vec::with_capacity(trades.len());
        // let mut quantities = Vec::with_capacity(trades.len());
        // let mut commissions = Vec::with_capacity(trades.len());

        // for trade in &trades {
        //     trade_uids.push(trade.uid);
        //     trade_kids.push(trade.kid);
        //     trade_eids.push(trade.eid);
        //     trade_symbols.push(trade.symbol);
        //     entry_times.push(trade.entry_time);
        //     exit_times.push(trade.exit_time);
        //     longs.push(trade.long);
        //     entry_prices.push(trade.entry_price);
        //     exit_prices.push(trade.exit_price);
        //     pnls.push(trade.pnl);
        //     volumes.push(trade.volume);
        //     quantities.push(trade.quantity);
        //     commissions.push(trade.commission);
        // }

        // let rows = tx
        //     .query(
        //         "INSERT INTO trades (uid, kid, eid, symbol, entry_time, exit_time, long, entry_price, exit_price, pnl, volume, quantity, commission ) SELECT t.uid, t.kid, t.eid, t.symbol, t.entry_time, t.exit_time, t.long, t.entry_price, t.exit_price, t.pnl, t.volume, t.quantity, t.commission FROM UNNEST( $1::INT4[], $2::INT4[], $3::INT2[], $4::INT2[], $5::INT8[], $6::INT8[], $7::BOOL[], $8::FLOAT8[], $9::FLOAT8[], $10::FLOAT8[], $11::FLOAT8[], $12::FLOAT8[], $13::FLOAT8[] ) AS t( uid, kid, eid, symbol, entry_time, exit_time, long, entry_price, exit_price, pnl, volume, quantity, commission ) RETURNING id ",
        //         &[
        //             &trade_uids,
        //             &trade_kids,
        //             &trade_eids,
        //             &trade_symbols,
        //             &entry_times,
        //             &exit_times,
        //             &longs,
        //             &entry_prices,
        //             &exit_prices,
        //             &pnls,
        //             &volumes,
        //             &quantities,
        //             &commissions,
        //         ]
        //     ).await
        //     .unwrap();

        // let trade_ids: Vec<i32> = rows
        //     .iter()
        //     .map(|r| r.get(0))
        //     .collect();

        // let mut fill_uids = Vec::new();
        // let mut fill_kids = Vec::new();
        // let mut fill_tids = Vec::new();
        // let mut fill_times = Vec::new();
        // let mut fill_symbols = Vec::new();
        // let mut fill_buys = Vec::new();
        // let mut fill_prices = Vec::new();
        // let mut fill_pnls = Vec::new();
        // let mut fill_qtys = Vec::new();
        // let mut fill_commissions = Vec::new();

        // for (trade, tid) in trades.iter().zip(trade_ids.iter()) {
        //     for fill in &trade.fills {
        //         fill_uids.push(uid);
        //         fill_kids.push(kid);
        //         fill_tids.push(*tid);
        //         fill_times.push(fill.time);
        //         fill_symbols.push(fill.symbol);
        //         fill_buys.push(fill.buy);
        //         fill_prices.push(fill.price);
        //         fill_pnls.push(fill.pnl);
        //         fill_qtys.push(fill.qty);
        //         fill_commissions.push(fill.commission);
        //     }
        // }

        // tx.execute(
        //     "INSERT INTO fills (uid, kid, tid, time, symbol, buy, price, pnl, qty, commission) SELECT t.uid, t.kid, t.tid, t.time, t.symbol, t.buy, t.price, t.pnl, t.qty, t.commission FROM UNNEST( $1::INT4[], $2::INT4[], $3::INT4[], $4::INT8[], $5::INT2[], $6::BOOL[], $7::FLOAT8[], $8::FLOAT8[], $9::FLOAT8[], $10::FLOAT8[] ) AS t( uid, kid, tid, time, symbol, buy, price, pnl, qty, commission ) ",
        //     &[
        //         &fill_uids,
        //         &fill_kids,
        //         &fill_tids,
        //         &fill_times,
        //         &fill_symbols,
        //         &fill_buys,
        //         &fill_prices,
        //         &fill_pnls,
        //         &fill_qtys,
        //         &fill_commissions,
        //     ]
        // ).await.unwrap();

        // tx.execute("UPDATE keys SET sync = $1 WHERE id = $2", &[&now, &kid]).await.unwrap();

        // tx.commit().await.unwrap();

        info!("История трейдов по ключу {} загружена", kid);
    }
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Raw {
    pub id: i64,
    pub symbol: String,
    pub qty: String,
    pub price: String,
    pub side: String,
    #[serde(rename = "orderId")]
    pub order_id: i64,
    #[serde(rename = "realizedPnl")]
    pub realized_pnl: String,
    pub commission: String,
    pub time: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Fill {
    pub id: i64,
    pub order_id: i64,
    pub time: i64,
    pub symbol: String,
    pub buy: bool,
    pub price: f64,
    pub pnl: f64,
    pub qty: f64,
    pub commission: f64,
}

#[derive(Debug, Deserialize)]
pub struct Error {
    pub code: i16,
    pub msg: String,
}

#[inline]
pub fn normalize(v: f64) -> f64 {
    (v * 1e8).round() / 1e8
}

#[derive(Debug, Serialize)]
pub struct Trade {
    pub uid: i32,
    pub kid: i32,
    pub eid: i16,
    pub symbol: String,
    pub entry_time: i64,
    pub exit_time: i64,
    pub long: bool,
    pub entry_price: f64,
    pub exit_price: f64,
    pub pnl: f64,
    pub volume: f64,
    pub quantity: f64,
    pub commission: f64,
    pub fills: Vec<Fill>,
}

#[derive(Clone)]
pub struct Open {
    pub fills: Vec<Fill>,
    pub long: bool,
    pub qty: Decimal,
    pub entry_time: i64,
    pub pnl: f64,
    pub volume: f64,
    pub commission: f64,
    pub entry_cost: f64,
    pub exit_cost: f64,
}
