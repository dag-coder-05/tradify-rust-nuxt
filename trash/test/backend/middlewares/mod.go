package middlewares

import (
	"backend/constants"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"strings"

	"github.com/savsgio/atreugo/v11"
)

func Cookie(ctx *atreugo.RequestCtx) error {
	if string(ctx.Method()) == "OPTIONS" {
		ctx.Response.Header.Set("Access-Control-Allow-Origin", constants.FRONTEND_URL)
		ctx.Response.Header.Set("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE")
		ctx.Response.Header.Set("Access-Control-Allow-Credentials", "true")
		ctx.SetStatusCode(204)
		return nil
	}

	token := string(ctx.Request.Header.Cookie("token"))

	if len(token) == 0 {
		ctx.Response.Header.Set("Access-Control-Allow-Origin", constants.FRONTEND_URL)
		ctx.Response.Header.Set("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE")
		ctx.Response.Header.Set("Access-Control-Allow-Credentials", "true")
		ctx.SetStatusCode(401)
		return nil
	}

	parts := strings.SplitN(token, "|", 3)

	mac := hmac.New(sha256.New, constants.SECRET)
	mac.Write([]byte(parts[1]))

	if base64.RawStdEncoding.EncodeToString(mac.Sum(nil))[:32] == parts[2] {
		ctx.SetUserValue("uid", parts[1])
		return ctx.Next()
	} else {
		ctx.SetStatusCode(401)
		return nil
	}
}
