#[derive(Clone)]
pub struct App {
    pub pool: deadpool_postgres::Pool,
    pub http: reqwest::Client,
}
