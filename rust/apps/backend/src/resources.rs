use axum::{ Json, Router, routing::get, extract::{ State, Extension, Query }, http::StatusCode };
use serde::{ Serialize, Deserialize };

use crate::config::App;

pub fn router() -> Router<App> {
    Router::new()
        .route("/user", get(user))
        .route("/trades", get(trades))
        .route("/fills", get(fills))
}

#[derive(Serialize)]
pub struct User {
    id: i32,
    name: String,
    email: String,
    public: Option<String>,
    keys: Vec<Key>,
}

#[derive(Serialize)]
pub struct Key {
    id: i32,
    eid: i16,
    title: String,
    public: String,
    secret: String,
    sync: i64,
    balance: f64,
    fills: Vec<Fill>,
}

#[derive(Serialize)]
pub struct Trade {
    id: i32,
    kid: i32,
    symbol: String,
    entry_time: i64,
    exit_time: Option<i64>,
    long: bool,
    entry_price: f64,
    exit_price: Option<f64>,
    pnl: f64,
    volume: f64,
    quantity: f64,
    commission: f64,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Fill {
    time: i64,
    symbol: String,
    buy: bool,
    price: f64,
    pnl: f64,
    qty: f64,
    commission: f64,
}

#[derive(Deserialize)]
pub struct TradesQueryParams {
    page: i64,
    size: i64,
}

#[derive(Serialize)]
pub struct TradesResponse {
    rows: Vec<Trade>,
    total: i64,
}

#[derive(Deserialize)]
pub struct FillsQueryParams {
    tid: i32,
}

pub async fn user(
    State(app): State<App>,
    Extension(uid): Extension<i32>
) -> Result<Json<User>, StatusCode> {
    let db = app.pool.get().await.unwrap();

    let user = db
        .query_one(
            "SELECT id, name, email, public
             FROM users
             WHERE id = $1",
            &[&uid]
        ).await
        .unwrap();

    let rows = db
        .query(
            "SELECT
    k.id,
    k.eid,
    k.title,
    k.public,
    k.secret,
    k.sync,
    k.balance,
    COALESCE(
        (
            SELECT json_agg(
                json_build_object(
                    'time', f.time,
                    'symbol', f.symbol,
                    'buy', f.buy,
                    'price', f.price,
                    'pnl', f.pnl,
                    'qty', f.qty,
                    'commission', f.commission
                )
                ORDER BY f.time
            )
            FROM fills f
            WHERE
                f.kid = k.id
                AND f.time > k.sync
        ),
        '[]'
    ) AS fills
FROM keys k
WHERE k.uid = $1",
            &[&uid]
        ).await
        .unwrap();

    let mut keys = Vec::with_capacity(rows.len());

    for row in rows {
        keys.push(Key {
            id: row.get(0),
            eid: row.get(1),
            title: row.get(2),
            public: row.get(3),
            secret: row.get(4),
            sync: row.get(5),
            balance: row.get(6),
            fills: row.get::<_, tokio_postgres::types::Json<Vec<Fill>>>(7).0,
        });
    }

    Ok(
        Json(User {
            id: user.get(0),
            name: user.get(1),
            email: user.get(2),
            public: user.get(3),
            keys,
        })
    )
}

pub async fn trades(
    State(app): State<App>,
    Extension(uid): Extension<i32>,
    Query(query): Query<TradesQueryParams>
) -> Json<TradesResponse> {
    let db = app.pool.get().await.unwrap();

    let limit = query.size.clamp(10, 100);
    let offset = (query.page.max(1) - 1) * limit;

    let rows = db
        .query(
            "SELECT id, kid, symbol, entry_time, exit_time, long, entry_price, exit_price, pnl, volume, quantity, commission
             FROM trades
             WHERE uid = $1
             ORDER BY exit_time DESC
             LIMIT $2 OFFSET $3",
            &[&uid, &limit, &offset]
        ).await
        .unwrap();

    let mut trades = Vec::with_capacity(rows.len());

    for row in rows {
        trades.push(Trade {
            id: row.get(0),
            kid: row.get(1),
            symbol: row.get("symbol"),
            entry_time: row.get("entry_time"),
            exit_time: row.get("exit_time"),
            long: row.get("long"),
            entry_price: row.get("entry_price"),
            exit_price: row.get("exit_price"),
            pnl: row.get("pnl"),
            volume: row.get("volume"),
            quantity: row.get("quantity"),
            commission: row.get("commission"),
        });
    }

    Json(TradesResponse {
        rows: trades,
        total: db
            .query_one("SELECT COUNT(*) FROM trades WHERE uid = $1", &[&uid]).await
            .unwrap()
            .get(0),
    })
}

pub async fn fills(
    State(app): State<App>,
    Extension(_uid): Extension<i32>,
    Query(query): Query<FillsQueryParams>
) -> Json<Vec<Fill>> {
    let db = app.pool.get().await.unwrap();

    let rows = db
        .query(
            "SELECT time, symbol, buy, price, pnl, qty, commission FROM fills WHERE tid = $1",
            &[&query.tid]
        ).await
        .unwrap();

    let mut fills = Vec::with_capacity(rows.len());

    for row in rows {
        fills.push(Fill {
            time: row.get(0),
            symbol: row.get(1),
            buy: row.get(2),
            price: row.get(3),
            pnl: row.get(4),
            qty: row.get(5),
            commission: row.get(6),
        });
    }

    Json(fills)
}
