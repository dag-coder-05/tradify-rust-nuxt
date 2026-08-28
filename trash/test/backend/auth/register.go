package auth

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"strconv"

	"backend/constants"
	"backend/databases"
	"backend/logging"
	"backend/validation"

	"github.com/savsgio/atreugo/v11"
	"golang.org/x/crypto/bcrypt"
)

type reqister struct {
	Name     string `json:"name" db:"password" validate:"required,min=3,max=16"`
	Email    string `json:"email" db:"password" validate:"required,email,min=5,max=254"`
	Password string `json:"password" db:"password" validate:"required,min=8,max=32"`
}

func Register(ctx *atreugo.RequestCtx) error {
	var req reqister

	json.Unmarshal(ctx.PostBody(), &req)

	if err := validation.Validatus.Struct(req); err != nil {
		return ctx.TextResponse("☠️☠️☠️")
	}

	hash, _ := bcrypt.GenerateFromPassword([]byte(req.Password), 10)

	var uid int64

	if err := databases.PgxPool.QueryRow(ctx.RequestCtx, "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id", req.Name, req.Email, hash).Scan(&uid); err != nil {
		logging.Logus("Register --> 1", err.Error())
		ctx.SetStatusCode(409)
		return nil
	}

	suid := strconv.FormatInt(uid, 10)

	mac := hmac.New(sha256.New, constants.SECRET)
	mac.Write([]byte(suid))

	ctx.Response.Header.Set("Set-Cookie", "token=v0|"+suid+"|"+base64.RawStdEncoding.EncodeToString(mac.Sum(nil))[:32]+"; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=99999999; Domain=."+constants.BACKEND_DOMAIN)

	ctx.SetStatusCode(201)
	return nil
}
