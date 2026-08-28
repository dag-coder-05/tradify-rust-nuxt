package api

import (
	"backend/databases"
	"backend/logging"
	"backend/tasks"
	"encoding/json"
	"fmt"

	"github.com/savsgio/atreugo/v11"
)

type order struct {
	Time   uint64  `json:"time"`
	Income float64 `json:"income"`
	Symbol string  `json:"symbol"`
}

func TradesChange(ctx *atreugo.RequestCtx) error {
	switch string(ctx.QueryArgs().Peek("section")) {
	case "tags":

		if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "UPDATE trades SET tags = $1 WHERE uid = $2 AND id = $3", ctx.PostBody(), ctx.UserValue("uid").(string), string(ctx.QueryArgs().Peek("id"))); err != nil {
			logging.Logus("TradesChange --> 1", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}

		ctx.SetStatusCode(204)
		return nil

	case "incomes":

		kid := string(ctx.QueryArgs().Peek("kid"))

		var status bool

		if err := databases.PgxPool.QueryRow(ctx.RequestCtx, "SELECT status FROM keys WHERE id = $1", kid).Scan(&status); err != nil {
			logging.Logus("TradesChange --> 2", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}

		if status {
			return nil
		}

		if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "UPDATE keys SET status = true WHERE uid = $1 AND id = $2", ctx.UserValue("uid").(string), kid); err != nil {
			logging.Logus("TradesChange --> 3", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}

		var orders []order

		json.Unmarshal(ctx.PostBody(), &orders)

		tx, _ := databases.PgxPool.Begin(ctx)

		defer tx.Rollback(ctx)

		for _, income := range orders {
			if _, err := tx.Exec(ctx.RequestCtx, "INSERT INTO orders (kid, time, income, symbol) VALUES ($1, $2, $3, $4)", kid, income.Time, income.Income, income.Symbol); err != nil {
				logging.Logus("TradesChange --> 4", err.Error())
				ctx.SetStatusCode(500)
				return nil
			}
		}

		tx.Commit(ctx.RequestCtx)

		fmt.Printf("Задача добавлена в очередь: KID=%s\n", kid)
		tasks.Queue <- tasks.Task{KID: kid}

		ctx.SetStatusCode(202)
		return nil

	case "klinechart":

		// if _, err := databases.PgxPool.Exec(ctx.RequestCtx, "UPDATE trades SET mae = $1, mfe = 2$ WHERE uid = $3 AND id = $4", ctx.PostBody(), ctx.UserValue("uid").(string), string(ctx.QueryArgs().Peek("id"))); err != nil {
		// 	logging.Logus("TradesChange --> 5", err.Error())
		// 	ctx.SetStatusCode(500)
		// 	return nil
		// }

		ctx.SetStatusCode(204)
		return nil

	default:
		return ctx.TextResponse("☠️☠️☠️")
	}
}
