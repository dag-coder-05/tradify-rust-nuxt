package api

import (
	"encoding/json"

	"backend/databases"
	"backend/logging"

	"github.com/jackc/pgx/v5"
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
	EntryTime  int64    `json:"entry_time" db:"entry_time"`
	ExitTime   int64    `json:"exit_time" db:"exit_time"`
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

	tx, err := databases.PgxPool.Begin(ctx)
	if err != nil {
		logging.Logus("KeysCreate --> 1", err)
		ctx.SetStatusCode(500)
		return nil
	}
	defer tx.Rollback(ctx)

	rows := make([][]any, len(trades))
	for i, t := range trades {
		dir := -100.0

		if t.Long {
			dir = 100
		}

		funding := 0.0
		if t.Funding != nil {
			funding = *t.Funding
		}

		profit := t.Pnl - t.Commission + funding

		rows[i] = []any{
			uid, kid, eid, t.Symbol, t.EntryTime, t.ExitTime, t.Long, t.MFE,
			t.ExitTime - t.EntryTime, t.EntryPrice, t.ExitPrice,
			((t.ExitPrice - t.EntryPrice) / t.ExitPrice) * dir,
			t.Pnl, profit, t.Vol, t.Volume, t.Qty, t.Turnover, t.Commission, t.Funding, t.Deposit,
		}
	}

	tx.CopyFrom(
		ctx.RequestCtx,
		pgx.Identifier{"trades"},
		[]string{"uid", "kid", "eid", "symbol", "entry_time", "exit_time", "long", "mfe", "duration",
			"entry_price", "exit_price", "price", "pnl", "profit", "vol", "volume", "qty", "turnover",
			"commission", "funding", "deposit"},
		pgx.CopyFromRows(rows),
	)

	if err := tx.Commit(ctx.RequestCtx); err != nil {
		logging.Logus("KeysCreate --> 2", err)
		ctx.SetStatusCode(500)
		return nil
	}

	ctx.SetStatusCode(201)
	return nil
}
