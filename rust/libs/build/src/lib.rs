use tracing_subscriber::{ fmt::{ time::FormatTime, format::Writer, self }, EnvFilter };
use deadpool_postgres::{ Config, Pool, Runtime };
use tokio_postgres::NoTls;
use tracing::{ info, warn, error };
use dotenvy::dotenv;
use chrono::Local;
use std::{ env::var };

struct Timer;

impl FormatTime for Timer {
    fn format_time(&self, w: &mut Writer<'_>) -> std::fmt::Result {
        write!(w, "{}", Local::now().format("%d.%m.%y %H:%M:%S"))
    }
}

pub fn init() -> Pool {
    fmt::fmt().with_timer(Timer).with_target(false).with_env_filter(EnvFilter::new("info")).init();

    info!("Запуск...");
    warn!("Запуск...");
    error!("Запуск...");

    dotenv().ok();

    let mut cfg = Config::new();

    cfg.host = Some(var("PG_HOST").unwrap());
    cfg.port = Some(var("PG_PORT").unwrap().parse().unwrap());
    cfg.user = Some(var("PG_USER").unwrap());
    cfg.password = Some(var("PG_PASSWORD").unwrap());
    cfg.dbname = Some(var("PG_DBNAME").unwrap());

    cfg.create_pool(Some(Runtime::Tokio1), NoTls).unwrap()
}
