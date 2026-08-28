package resources

import (
	"backend/databases"
	"backend/logging"

	"github.com/savsgio/atreugo/v11"
)

type kline struct {
	Open   float64 `json:"open" db:"open"`
	High   float64 `json:"high" db:"high"`
	Low    float64 `json:"low" db:"low"`
	Close  float64 `json:"close" db:"close"`
	Volume float64 `json:"volume" db:"volume"`
	Time   uint32  `json:"time" db:"time"`
	EID    int8    `json:"eid" db:"eid"`
	Symbol string  `json:"symbol" db:"symbol"`
}

func Sekundka(ctx *atreugo.RequestCtx) error {
	eid := string(ctx.QueryArgs().Peek("eid"))
	end := string(ctx.QueryArgs().Peek("end"))
	start := string(ctx.QueryArgs().Peek("start"))
	symbol := string(ctx.QueryArgs().Peek("symbol"))

	rows, err := databases.PgxPool.Query(ctx.RequestCtx, "SELECT symbol, eid, open, high, low, close, volume FROM klines WHERE symbol = $1 AND eid = $2 AND time >= $3 AND time <= $4", symbol, eid, start, end)
	if err != nil {
		logging.Logus("Sekundka --> 1", err.Error())
		ctx.SetStatusCode(500)
		return nil
	}
	defer rows.Close()

	klines := []kline{}

	for rows.Next() {
		var kline kline

		rows.Scan(&kline.Open)

		klines = append(klines, kline)
	}

	return ctx.JSONResponse(klines)
}
