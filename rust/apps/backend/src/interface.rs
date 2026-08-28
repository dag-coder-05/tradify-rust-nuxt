use axum::{
    Json,
    Router,
    routing::{ post, delete, patch },
    extract::{ Extension, State, Query },
    http::StatusCode,
    response::IntoResponse,
};
use serde::Deserialize;
use serde_json::json;

use crate::config::App;

pub fn router() -> Router<App> {
    Router::new()
        .nest(
            "/users",
            Router::new()
                .route("/social", patch(users_patch_social))
                .route("/password", patch(users_patch_password))
        )
        .nest(
            "/keys",
            Router::new()
                .route("/", post(keys_create))
                .route("/", delete(keys_delete))
                .route("/sync", patch(keys_patch_sync))
        )
}

#[derive(Deserialize, Debug)]
pub struct UsersSocialQueryParams {
    name: String,
    public: Option<String>,
}

#[derive(Deserialize, Debug)]
pub struct UsersPasswordQueryParams {
    password: String,
    value: String,
}

#[derive(Deserialize, Debug)]
pub struct KeysCreateRequestBody {
    title: String,
    public: String,
    secret: String,
    markets: Vec<i16>,
}

#[derive(Deserialize)]
pub struct KeysDeleteQueryParams {
    id: i32,
}

#[derive(Deserialize)]
pub struct KeysPatchSyncRequestBody {
    ids: Vec<i32>,
}

pub async fn users_patch_social(
    State(app): State<App>,
    Extension(uid): Extension<i32>,
    Query(params): Query<UsersSocialQueryParams>
) -> impl IntoResponse {
    let db = app.pool.get().await.unwrap();

    db.execute(
        "UPDATE users SET name = $1, public = NULLIF($2, '') WHERE id = $3",
        &[&params.name, &params.public, &uid]
    ).await.unwrap();

    StatusCode::NO_CONTENT
}

pub async fn users_patch_password(
    State(app): State<App>,
    Extension(uid): Extension<i32>,
    Query(params): Query<UsersPasswordQueryParams>
) -> impl IntoResponse {
    let _db = app.pool.get().await.unwrap();

    println!("{}", params.password);
    println!("{}", params.value);
    println!("{}", uid);

    StatusCode::NO_CONTENT
}

pub async fn keys_create(
    State(app): State<App>,
    Extension(uid): Extension<i32>,
    Json(body): Json<KeysCreateRequestBody>
) -> impl IntoResponse {
    let db = app.pool.get().await.unwrap();

    let stmt = db
        .prepare(
            "INSERT INTO keys (uid, eid, title, public, secret) SELECT $1, eid, $3, $4, $5 FROM UNNEST($2::smallint[]) AS eid RETURNING id"
        ).await
        .unwrap();

    let rows = db
        .query(&stmt, &[&uid, &body.markets, &body.title, &body.public, &body.secret]).await
        .unwrap();

    let mut ids = Vec::with_capacity(rows.len());

    for row in rows {
        let id: i32 = row.get(0);

        ids.push(id);
    }

    (StatusCode::CREATED, Json(json!(ids)))
}

pub async fn keys_delete(
    State(app): State<App>,
    Extension(uid): Extension<i32>,
    Query(params): Query<KeysDeleteQueryParams>
) -> impl IntoResponse {
    let db = app.pool.get().await.unwrap();

    let stmt = db.prepare("DELETE FROM keys WHERE id = $1 AND uid = $2").await.unwrap();

    db.execute(&stmt, &[&params.id, &uid]).await.unwrap();

    StatusCode::NO_CONTENT
}

pub async fn keys_patch_sync(
    State(app): State<App>,
    Extension(uid): Extension<i32>,
    Json(body): Json<KeysPatchSyncRequestBody>
) -> impl IntoResponse {
    let db = app.pool.get().await.unwrap();

    db.execute(
        "
        UPDATE keys
        SET synced = false
        WHERE id = ANY($1)
        AND uid = $2
        ",
        &[&body.ids, &uid]
    ).await.unwrap();

    StatusCode::NO_CONTENT
}
