package auth

import (
	"github.com/savsgio/atreugo/v11"
)

func Check(ctx *atreugo.RequestCtx) error {
	ctx.SetStatusCode(204)
	return nil
}
