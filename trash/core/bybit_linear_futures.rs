// use serde::{ Deserialize, Serialize };
// use tokio::{ sync::mpsc::Receiver };

// use crate::config::App;

// use super::models;

// #[derive(Debug, Deserialize)]
// pub struct Response {
//     pub result: Result,
// }

// #[derive(Debug, Deserialize)]
// pub struct Result {
//     pub list: Vec<Raw>,
// }

// #[derive(Debug, Clone, Deserialize, Serialize)]
// pub struct Raw {
//     #[serde(rename = "execId")]
//     pub exec_id: i64,
//     #[serde(rename = "orderId")]
//     pub order_id: i64,
//     pub symbol: String,
//     pub side: String,
//     #[serde(rename = "execPrice")]
//     pub exec_price: String,
//     #[serde(rename = "execQty")]
//     pub exec_qty: String,
//     #[serde(rename = "execFee")]
//     pub exec_fee: String,
//     #[serde(rename = "execTime")]
//     pub exec_time: String,
// }

// #[derive(Debug, Deserialize)]
// pub struct Error {
//     #[serde(rename = "retCode")]
//     pub code: i32,
//     #[serde(rename = "retMsg")]
//     pub msg: String,
// }

// pub async fn worker(app: App) {}

use crate::config::App;

pub async fn worker(app: App) {}
