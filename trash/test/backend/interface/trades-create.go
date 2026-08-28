package api

import (
	"encoding/json"

	"backend/databases"
	"backend/logging"

	"github.com/savsgio/atreugo/v11"
)

type trade struct {
	Funding    *float64 `json:"funding" db:"funding"`
	Deposit    *float64 `json:"deposit" db:"deposit"`
	EntryPrice float64  `json:"entry_price" db:"entry_price"`
	ExitPrice  float64  `json:"exit_price" db:"exit_price"`
	Commission float64  `json:"commission" db:"commission"`
	Turnover   float64  `json:"turnover" db:"turnover"`
	Volume     float64  `json:"volume" db:"volume"`
	Pnl        float64  `json:"pnl" db:"pnl"`
	Vol        float64  `json:"vol" db:"vol"`
	Qty        float64  `json:"qty" db:"qty"`
	MFE        float64  `json:"mfe" db:"mfe"`
	EntryTime  uint64   `json:"entry_time" db:"entry_time"`
	ExitTime   uint64   `json:"exit_time" db:"exit_time"`
	UID        int      `json:"uid" db:"uid"`
	KID        int      `json:"kid" db:"kid"`
	EID        int8     `json:"eid" db:"eid"`
	Long       bool     `json:"long" db:"long"`
	Symbol     string   `json:"symbol" db:"symbol"`
}

func TradesCreate(ctx *atreugo.RequestCtx) error {
	uid := ctx.UserValue("uid").(string)

	kid := string(ctx.QueryArgs().Peek("kid"))
	eid := string(ctx.QueryArgs().Peek("eid"))

	var trades []trade

	json.Unmarshal(ctx.PostBody(), &trades)

	tx, _ := databases.PgxPool.Begin(ctx)

	defer tx.Rollback(ctx)

	for _, trade := range trades {
		var direction float64

		if trade.Long {
			direction = 100
		} else {
			direction = -100
		}

		var funding float64 = 0

		if trade.Funding != nil {
			funding = *trade.Funding
		}

		profit := trade.Pnl - trade.Commission + funding

		if _, err := tx.Exec(ctx.RequestCtx,
			"INSERT INTO trades (uid, kid, eid, symbol, entry_time, exit_time, long, mfe, duration, entry_price, exit_price, price, pnl, profit, vol, volume, qty, turnover, commission, funding, deposit) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21)",
			uid, kid, eid, trade.Symbol, trade.EntryTime, trade.ExitTime, trade.Long, trade.MFE, trade.ExitTime-trade.EntryTime, trade.EntryPrice, trade.ExitPrice, ((trade.ExitPrice-trade.EntryPrice)/trade.ExitPrice)*direction, trade.Pnl, profit, trade.Vol, trade.Volume, trade.Qty, trade.Turnover, trade.Commission, trade.Funding, trade.Deposit); err != nil {

			logging.Logus("TradesCreate --> 1", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}
	}

	tx.Commit(ctx.RequestCtx)

	ctx.SetStatusCode(201)
	return nil
}
