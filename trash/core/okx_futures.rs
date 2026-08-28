// use serde::{ Deserialize, Serialize };
// use tokio::{ sync::mpsc::Receiver };

// use crate::config::App;

// use super::models;

// #[derive(Debug, Deserialize)]
// pub struct Response {
//     pub data: Vec<Raw>,
// }

// #[derive(Debug, Clone, Deserialize, Serialize)]
// pub struct Raw {
//     #[serde(rename = "tradeId")]
//     pub trade_id: i64,

//     #[serde(rename = "ordId")]
//     pub order_id: i64,

//     #[serde(rename = "fillTime")]
//     pub fill_time: String,

//     #[serde(rename = "instId")]
//     pub symbol: String,

//     pub side: String,

//     #[serde(rename = "fillPx")]
//     pub fill_price: String,

//     #[serde(rename = "fillSz")]
//     pub fill_qty: String,

//     #[serde(rename = "fillPnl")]
//     pub fill_pnl: String,

//     pub fee: String,
// }

// #[derive(Debug, Deserialize)]
// pub struct Error {
//     pub code: String,
//     pub msg: String,
// }

// pub async fn worker(app: App) {}

use crate::config::App;

pub async fn worker(app: App) {}
