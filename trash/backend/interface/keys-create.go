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
	"backend/validation"

	"github.com/savsgio/atreugo/v11"
)

type request struct {
	Title   string `json:"title" db:"title" validate:"required,max=100"`
	Public  string `json:"public" db:"public" validate:"required"`
	Secret  string `json:"secret" db:"secret" validate:"required"`
	Markets []int  `json:"markets"`
}

func KeysCreate(ctx *atreugo.RequestCtx) error {
	uid := ctx.UserValue("uid").(string)

	var key request

	json.Unmarshal(ctx.PostBody(), &key)

	if err := validation.Validatus.Struct(key); err != nil {
		return nil
	}

	var ids [][]int

	for _, eid := range key.Markets {
		var (
			id    int
			alias string
		)

		switch eid {
		case 0:
			query := "timestamp=" + strconv.FormatInt(time.Now().UnixMilli(), 10) + "&recvWindow=60000"
			mac := hmac.New(sha256.New, []byte(key.Secret))
			mac.Write([]byte(query))

			req, _ := http.NewRequest("GET", "https://fapi.binance.com/fapi/v3/balance?"+query+"&signature="+hex.EncodeToString(mac.Sum(nil)), nil)

			req.Header.Set("X-MBX-APIKEY", key.Public)

			client := &http.Client{Timeout: 60 * time.Second}

			resp, err := client.Do(req)
			if err != nil {
				logging.Logus("KeysCreate --> 1", err)
				ctx.SetStatusCode(502)
				return nil
			}

			defer resp.Body.Close()

			bytes, _ := io.ReadAll(resp.Body)

			if resp.StatusCode != 200 {
				var response struct {
					Code int16 `json:"code"`
				}

				json.Unmarshal(bytes, &response)

				out := map[string]string{}

				switch response.Code {
				case -2014:
					out["public"] = "Публичный ключ не действительный!"
				case -1022:
					out["secret"] = "Секретный ключ не действительный!"
				default:
					out["public"] = "Неизвестная ошибка от Binance!"
				}

				return ctx.JSONResponse(out, 400)
			}

			var response []struct {
				AccountAlias string `json:"accountAlias"`
			}

			json.Unmarshal(bytes, &response)

			alias = response[0].AccountAlias

		case 1:
			alias = "Binance Spot Alias"
		}

		if err := databases.PgxPool.QueryRow(ctx.RequestCtx, `INSERT INTO keys (uid, eid, alias, title, public, secret) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`, uid, eid, alias, key.Title, key.Public, key.Secret).Scan(&id); err != nil {
			logging.Logus("KeysCreate --> 1", err)
			ctx.SetStatusCode(500)
			return nil
		}

		ids = append(ids, []int{eid, id})
	}

	return ctx.JSONResponse(ids, 201)
}
