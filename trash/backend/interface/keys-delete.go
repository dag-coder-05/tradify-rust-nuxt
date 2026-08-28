package api

import (
	"backend/databases"

	"github.com/savsgio/atreugo/v11"
)

func KeysDelete(ctx *atreugo.RequestCtx) error {
	if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "DELETE FROM keys WHERE id = $1 AND uid = $2", string(ctx.QueryArgs().Peek("id")), ctx.UserValue("uid").(string)); err != nil {
		return nil
	}

	ctx.SetStatusCode(204)
	return nil
}
