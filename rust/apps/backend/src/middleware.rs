use hmac_sha256::HMAC;
use axum::{
    http::{ StatusCode, HeaderValue, Method, header::CONTENT_TYPE },
    extract::{ Request },
    response::Response,
    middleware::Next,
};
use hex::encode;
use tower_http::cors::CorsLayer;
use std::env::var;

use crate::config::SECRET;

pub async fn cookie(mut request: Request, next: Next) -> Result<Response, StatusCode> {
    if request.uri().path().starts_with("/a") {
        return Ok(next.run(request).await);
    }

    let cookie = request.headers().get("cookie");

    let token = cookie
        .and_then(|h| h.to_str().ok())
        .and_then(|s| s.strip_prefix("token="))
        .ok_or(StatusCode::UNAUTHORIZED)?
        .split_once('|')
        .ok_or(StatusCode::BAD_REQUEST)?;

    let uid: i32 = token.0.parse().map_err(|_| StatusCode::BAD_REQUEST)?;

    if token.1 == encode(HMAC::mac(uid.to_be_bytes(), SECRET)) {
        request.extensions_mut().insert(uid);

        Ok(next.run(request).await)
    } else {
        Err(StatusCode::FORBIDDEN)
    }
}

pub fn cors() -> CorsLayer {
    CorsLayer::new()
        .allow_origin(var("FRONTEND_URL").unwrap().parse::<HeaderValue>().unwrap())
        .allow_methods([Method::GET, Method::POST, Method::PATCH, Method::DELETE])
        .allow_headers([CONTENT_TYPE])
        .allow_credentials(true)
}
