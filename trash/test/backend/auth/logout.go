package auth

import (
	"backend/constants"

	"github.com/savsgio/atreugo/v11"
)

func Logout(ctx *atreugo.RequestCtx) error {
	ctx.Response.Header.Set("Set-Cookie", "token=; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=0; Domain=."+constants.BACKEND_DOMAIN)

	ctx.SetStatusCode(204)
	return nil
}
