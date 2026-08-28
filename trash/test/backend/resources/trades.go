package resources

import (
	"strconv"
	"time"

	"backend/databases"
	"backend/logging"

	"github.com/savsgio/atreugo/v11"
)

type trade struct {
	Funding    *float32 `json:"funding,omitempty" db:"funding"`
	Deposit    *float32 `json:"deposit,omitempty" db:"deposit"`
	MAE        *float32 `json:"mae,omitempty" db:"mae"`
	EntryTime  uint64   `json:"entry_time" db:"entry_time"`
	ExitTime   uint64   `json:"exit_time" db:"exit_time"`
	EntryPrice float32  `json:"entry_price" db:"entry_price"`
	ExitPrice  float32  `json:"exit_price" db:"exit_price"`
	Commission float32  `json:"commission" db:"commission"`
	Profit     float32  `json:"profit" db:"profit"`
	Pnl        float32  `json:"pnl" db:"pnl"`
	Vol        float32  `json:"vol" db:"vol"`
	Qty        float32  `json:"qty" db:"qty"`
	MFE        float32  `json:"mfe" db:"mfe"`
	KID        int      `json:"kid" db:"kid"`
	ID         int      `json:"id" db:"id"`
	Long       bool     `json:"long" db:"long"`
	EID        int8     `json:"eid" db:"eid"`
	Tags       []string `json:"tags,omitempty" db:"tags"`
	Symbol     string   `json:"symbol" db:"symbol"`
}

func Trades(ctx *atreugo.RequestCtx) error {
	switch string(ctx.QueryArgs().Peek("section")) {
	case "overview":
		currentTime := time.Now().UnixMilli()

		return ctx.JSONResponse(currentTime)

	case "table":
		uid := ctx.UserValue("uid").(string)

		page, _ := strconv.Atoi(string(ctx.QueryArgs().Peek("page")))
		size, _ := strconv.Atoi(string(ctx.QueryArgs().Peek("size")))

		var total int

		if err := databases.PgxPool.QueryRow(ctx.RequestCtx, "SELECT COUNT(*) FROM trades WHERE uid = $1", uid).Scan(&total); err != nil {
			logging.Logus("Trades --> 1", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}

		rows, err := databases.PgxPool.Query(ctx.RequestCtx, "SELECT id, kid, eid, symbol, tags, entry_time, exit_time, long, mfe, mae, entry_price, exit_price, pnl, profit, vol, qty, commission, funding, deposit FROM trades WHERE uid = $1 ORDER BY exit_time DESC LIMIT $2 OFFSET $3", uid, size, (page-1)*size)
		if err != nil {
			logging.Logus("Trades --> 2", err.Error())
			ctx.SetStatusCode(500)
			return nil
		}
		defer rows.Close()

		trades := []trade{}

		for rows.Next() {
			var trade trade

			rows.Scan(&trade.ID, &trade.KID, &trade.EID, &trade.Symbol, &trade.Tags, &trade.EntryTime, &trade.ExitTime, &trade.Long, &trade.MFE, &trade.MAE, &trade.EntryPrice, &trade.ExitPrice, &trade.Pnl, &trade.Profit, &trade.Vol, &trade.Qty, &trade.Commission, &trade.Funding, &trade.Deposit)

			trades = append(trades, trade)
		}

		return ctx.JSONResponse(struct {
			Total  int     `json:"total"`
			Pages  int     `json:"pages"`
			Trades []trade `json:"data"`
		}{
			Total:  total,
			Pages:  (total + size - 1) / size,
			Trades: trades,
		})

	case "interval":
		return ctx.JSONResponse(nil)

	default:
		return ctx.TextResponse("☠️☠️☠️")
	}
}
