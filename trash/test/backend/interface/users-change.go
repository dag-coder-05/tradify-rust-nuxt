package api

import (
	"backend/databases"
	"backend/logging"
	"backend/validation"

	"github.com/savsgio/atreugo/v11"
	"golang.org/x/crypto/bcrypt"
)

func UsersChange(ctx *atreugo.RequestCtx) error {
	switch string(ctx.QueryArgs().Peek("section")) {
	case "social":
		name := string(ctx.QueryArgs().Peek("name"))
		public := string(ctx.QueryArgs().Peek("public"))

		var err error

		if err = validation.Validatus.Var(name, "required,min=3,max=30"); err != nil {
			return ctx.TextResponse("☠️☠️☠️")
		}
		if err = validation.Validatus.Var(public, "max=40"); err != nil {
			return ctx.TextResponse("☠️☠️☠️")
		}

		var p *string

		if public == "" {
			p = nil
		} else {
			p = &public
		}

		if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "UPDATE users SET name = $1, public = $2 WHERE id = $3", name, p, ctx.UserValue("uid").(string)); err != nil {
			logging.Logus("UsersChange --> 1", err.Error())
			ctx.SetStatusCode(409)
			return nil
		}

		ctx.SetStatusCode(204)
		return nil

	case "password":
		uid := ctx.UserValue("uid").(string)
		var password []byte

		if err := databases.PgxPool.QueryRow(ctx.RequestCtx, "SELECT password FROM users WHERE id = $1", uid).Scan(&password); err != nil {
			logging.Logus("UsersChange --> 2", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}

		if err := bcrypt.CompareHashAndPassword(ctx.QueryArgs().Peek("password"), password); err != nil {
			ctx.SetStatusCode(400)
			return nil
		}

		hash, _ := bcrypt.GenerateFromPassword(ctx.QueryArgs().Peek("value"), 10)

		if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "UPDATE users SET password = $1 WHERE id = $2", hash, uid); err != nil {
			logging.Logus("UsersChange --> 3", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}

		ctx.SetStatusCode(204)
		return nil

	default:
		return ctx.TextResponse("☠️☠️☠️")
	}
}
