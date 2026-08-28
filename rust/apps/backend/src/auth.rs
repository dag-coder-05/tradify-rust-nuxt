use hex::encode;
use serde::Deserialize;
use hmac_sha256::HMAC;
use argon2::{
    Argon2,
    password_hash::{ PasswordHash, PasswordHasher, PasswordVerifier, SaltString, rand_core::OsRng },
};
use axum::{
    Json,
    Router,
    routing::post,
    extract::State,
    http::{ HeaderMap, HeaderValue, StatusCode, header::SET_COOKIE },
    response::IntoResponse,
};

use crate::config::{ App, SECRET };

pub fn router() -> Router<App> {
    Router::new()
        .route("/register", post(register))
        .route("/login", post(login))
        .route("/logout", post(logout))
}

#[derive(Deserialize, Debug)]
pub struct RegisterRequestBody {
    name: String,
    email: String,
    password: String,
}

#[derive(Deserialize, Debug)]
pub struct LoginRequestBody {
    email: String,
    password: String,
}

pub async fn register(
    State(app): State<App>,
    Json(body): Json<RegisterRequestBody>
) -> impl IntoResponse {
    let db = app.pool.get().await.unwrap();

    let uid: i32 = (
        match
            db.query_one(
                "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id",
                &[
                    &body.name,
                    &body.email,
                    &Argon2::default()
                        .hash_password(body.password.as_bytes(), &SaltString::generate(&mut OsRng))
                        .unwrap()
                        .to_string(),
                ]
            ).await
        {
            Ok(row) => row,
            Err(_) => {
                return (StatusCode::CONFLICT, HeaderMap::new());
            }
        }
    ).get(0);

    let mut headers = HeaderMap::new();

    headers.insert(
        SET_COOKIE,
        HeaderValue::from_str(
            &format!(
                "token={}|{}; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=99999999",
                uid,
                encode(HMAC::mac(&uid.to_be_bytes(), SECRET))
            )
        ).unwrap()
    );

    (StatusCode::CREATED, headers)
}

pub async fn login(
    State(app): State<App>,
    Json(body): Json<LoginRequestBody>
) -> impl IntoResponse {
    let db = app.pool.get().await.unwrap();

    let row = match
        db.query_opt("SELECT id, password FROM users WHERE email = $1", &[&body.email]).await
    {
        Ok(Some(row)) => row,
        Ok(None) => {
            return (StatusCode::UNAUTHORIZED, HeaderMap::new());
        }
        Err(_) => {
            return (StatusCode::INTERNAL_SERVER_ERROR, HeaderMap::new());
        }
    };

    let id: i32 = row.get(0);
    let hash: String = row.get(1);

    let parsed = PasswordHash::new(&hash).unwrap();

    if Argon2::default().verify_password(body.password.as_bytes(), &parsed).is_err() {
        return (StatusCode::UNAUTHORIZED, HeaderMap::new());
    }

    let mut headers = HeaderMap::new();

    headers.insert(
        SET_COOKIE,
        HeaderValue::from_str(
            &format!(
                "token={}|{}; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=99999999",
                id,
                encode(HMAC::mac(&id.to_be_bytes(), SECRET))
            )
        ).unwrap()
    );

    (StatusCode::OK, headers)
}

pub async fn logout() -> impl IntoResponse {
    let mut headers = HeaderMap::new();

    headers.insert(
        SET_COOKIE,
        HeaderValue::from_static("token=; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=0")
    );

    (StatusCode::OK, headers)
}
