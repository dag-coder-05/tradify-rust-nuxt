use tokio::{ net::TcpListener };
use axum::{ Router, middleware::from_fn, serve };
use std::env::var;

mod middleware;
mod interface;
mod resources;
mod config;
mod auth;

#[tokio::main]
async fn main() {
    let app = config::App {
        pool: build::init(),
    };

    serve(
        TcpListener::bind(var("BACKEND_URL").unwrap()).await.unwrap(),

        Router::new()
            .nest("/auth", auth::router())
            .nest("/resources", resources::router())
            .nest("/interface", interface::router())

            .layer(from_fn(middleware::cookie))
            .layer(middleware::cors())

            .with_state(app)
    ).await.unwrap();
}
