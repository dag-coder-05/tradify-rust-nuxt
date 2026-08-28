use serde::{ Serialize, Deserialize };
use rust_decimal::Decimal;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Fill {
    pub id: i64,
    pub order_id: i64,
    pub time: i64,
    pub symbol: i16,
    pub buy: bool,
    pub price: f64,
    pub pnl: f64,
    pub qty: f64,
    pub commission: f64,
}

#[derive(Debug, Serialize)]
pub struct Trade {
    pub uid: i32,
    pub kid: i32,
    pub eid: i16,
    pub symbol: i16,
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
pub struct OpenTrade {
    pub fills: Vec<Fill>,
    pub long: bool,
    // pub qty: f64,
    pub qty: Decimal,
    pub entry_time: i64,
    pub pnl: f64,
    pub volume: f64,
    pub commission: f64,
    pub entry_cost: f64,
    pub exit_cost: f64,
}
