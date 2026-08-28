package auth

import (
	"backend/constants"
	"backend/databases"
	"backend/logging"
	"crypto/hmac"
	"crypto/sha256"
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"strconv"

	"github.com/savsgio/atreugo/v11"
	"golang.org/x/crypto/bcrypt"
)

type login struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

func Login(ctx *atreugo.RequestCtx) error {
	var req login

	json.Unmarshal(ctx.PostBody(), &req)

	var uid int64
	var password string

	if err := databases.PgxPool.QueryRow(ctx.RequestCtx, "SELECT id, password FROM users WHERE email = $1", req.Email).Scan(&uid, &password); err != nil {
		if err == sql.ErrNoRows {
			ctx.SetStatusCode(401)
			return nil
		} else {
			logging.Logus("Login --> 1", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}
	}

	if err := bcrypt.CompareHashAndPassword([]byte(password), []byte(req.Password)); err != nil {
		ctx.SetStatusCode(401)
		return nil
	}

	suid := strconv.FormatInt(uid, 10)

	mac := hmac.New(sha256.New, constants.SECRET)
	mac.Write([]byte(suid))

	ctx.Response.Header.Set("Set-Cookie", "token=v0|"+suid+"|"+base64.RawStdEncoding.EncodeToString(mac.Sum(nil))[:32]+"; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=99999999; Domain=."+constants.BACKEND_DOMAIN)

	ctx.SetStatusCode(204)
	return nil
}
