package api

import (
	"backend/databases"
	"backend/logging"

	"github.com/savsgio/atreugo/v11"
)

func KeysDelete(ctx *atreugo.RequestCtx) error {
	id := string(ctx.QueryArgs().Peek("id"))

	var uid string

	if err := databases.PgxPool.QueryRow(ctx.RequestCtx, "SELECT uid FROM keys WHERE id = $1", id).Scan(&uid); err != nil {
		logging.Logus("KeysDelete --> 1", err.Error())
		ctx.SetStatusCode(500)
		return nil
	}

	if uid != (ctx.UserValue("uid").(string)) {
		return nil
	}

	if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "DELETE FROM trades WHERE kid = $1", id); err != nil {
		logging.Logus("KeysDelete --> 2", err.Error())
		ctx.SetStatusCode(500)
		return nil
	}

	if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "DELETE FROM keys WHERE id = $1", id); err != nil {
		logging.Logus("KeysDelete --> 3", err.Error())
		ctx.SetStatusCode(500)
		return nil
	}

	ctx.SetStatusCode(204)
	return nil
}
