package api

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"net/http"
	"strconv"
	"time"

	"backend/databases"
	"backend/logging"
	"backend/resources"

	"github.com/savsgio/atreugo/v11"
)

func KeysCreate(ctx *atreugo.RequestCtx) error {
	var key resources.Key

	json.Unmarshal(ctx.PostBody(), &key)

	switch key.EID {
	case 11:
		query := "timestamp=" + strconv.FormatInt(time.Now().UnixMilli(), 10) + "&recvWindow=60000"
		mac := hmac.New(sha256.New, []byte(key.Secret))
		mac.Write([]byte(query))

		req, _ := http.NewRequest("GET", "https://fapi.binance.com/fapi/v3/balance?"+query+"&signature="+hex.EncodeToString(mac.Sum(nil)), nil)

		req.Header.Set("X-MBX-APIKEY", key.Public)

		client := &http.Client{Timeout: 60 * time.Second}

		resp, err := client.Do(req)
		if err != nil {
			logging.Logus("KeysCreate --> 1", err.Error())
			ctx.SetStatusCode(502)
			return nil
		}
		defer resp.Body.Close()

		bytes, _ := io.ReadAll(resp.Body)

		var response []struct {
			AccountAlias string `json:"accountAlias"`
		}

		json.Unmarshal(bytes, &response)

		if err := databases.PgxPool.QueryRow(ctx.RequestCtx, `INSERT INTO keys (uid, eid, alias, title, public, secret) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`, ctx.UserValue("uid").(string), key.EID, response[0].AccountAlias, key.Title, key.Public, key.Secret).Scan(&key.ID); err != nil {
			logging.Logus("KeysCreate --> 2", err.Error())
			ctx.SetStatusCode(409)
			return nil
		}

		return ctx.JSONResponse(key.ID, 201)

	case 21:
		return nil

	default:
		return ctx.TextResponse("☠️☠️☠️")
	}
}

// balance, _ := strconv.ParseFloat(response.Balance, 64)
