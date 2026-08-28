package api

import (
	"backend/databases"
	"backend/logging"
	"backend/validation"

	"github.com/go-playground/validator/v10"
	"github.com/savsgio/atreugo/v11"
	"golang.org/x/crypto/bcrypt"
)

type Social struct {
	Name   string `validate:"required,max=100"`
	Public string `validate:"max=100"`
}

func UsersChange(ctx *atreugo.RequestCtx) error {
	switch string(ctx.QueryArgs().Peek("section")) {
	case "social":
		user := Social{
			Name:   string(ctx.QueryArgs().Peek("name")),
			Public: string(ctx.QueryArgs().Peek("public")),
		}

		// var err error

		// if err = validation.Validatus.Var(name, "required,min=3,max=30"); err != nil {
		// 	// err.Tag() не работает
		// 	return ctx.TextResponse("☠️☠️☠️")
		// }
		// if err = validation.Validatus.Var(public, "max=40"); err != nil {
		// 	return ctx.TextResponse("☠️☠️☠️")
		// }

		if errs, ok := validation.Validatus.Struct(user).(validator.ValidationErrors); ok {
			out := map[string]string{}
			for _, err := range errs {
				switch err.Field() {
				case "Name":
					switch err.Tag() {
					case "required":
						out["name"] = "Имя не указано"
					case "max":
						out["name"] = "Не более 100 символов"
					}
				case "Public":
					out["public"] = "Не более 100 символов"
				}
			}
			return ctx.JSONResponse(out, 400)
		}

		var p *string

		if user.Public == "" {
			p = nil
		} else {
			p = &user.Public
		}

		if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "UPDATE users SET name = $1, public = $2 WHERE id = $3", user.Name, p, ctx.UserValue("uid").(string)); err != nil {
			logging.Logus("UsersChange --> 1", err)
			ctx.SetStatusCode(409)
			return nil
		}

		ctx.SetStatusCode(204)
		return nil

	case "password":
		uid := ctx.UserValue("uid").(string)

		var password []byte

		if err := databases.PgxPool.QueryRow(ctx.RequestCtx, "SELECT password FROM users WHERE id = $1", uid).Scan(&password); err != nil {
			logging.Logus("UsersChange --> 2", err)
			ctx.SetStatusCode(500)
			return nil
		}

		if err := bcrypt.CompareHashAndPassword(ctx.QueryArgs().Peek("password"), password); err != nil {
			ctx.SetStatusCode(400)
			return ctx.JSONResponse(map[string]string{"current": "Неверный пароль"})
		}

		hash, _ := bcrypt.GenerateFromPassword(ctx.QueryArgs().Peek("value"), 10)

		if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "UPDATE users SET password = $1 WHERE id = $2", hash, uid); err != nil {
			logging.Logus("UsersChange --> 3", err)
			ctx.SetStatusCode(500)
			return nil
		}

		ctx.SetStatusCode(204)
		return nil

	default:
		return ctx.TextResponse("☠️☠️☠️")
	}
}
