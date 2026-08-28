package api

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"time"

	"github.com/savsgio/atreugo/v11"
)

func NewOrder(ctx *atreugo.RequestCtx) error {
	symbol := string(ctx.QueryArgs().Peek("symbol"))
	side := string(ctx.QueryArgs().Peek("side"))
	qty := string(ctx.QueryArgs().Peek("qty"))

	params := fmt.Sprintf(
		"symbol=%s&side=%s&quantity=%s&type=MARKET&timestamp=%d&recvWindow=60000",
		symbol, side, qty, time.Now().UnixMilli(),
	)

	req, err := http.NewRequest("POST", fmt.Sprintf(
		"https://testnet.binancefuture.com/fapi/v1/order?%s&signature=%s",
		params,
		signature(params, "635bfdb1b9e099d71f4befd9b45b8af628691719470d27abb904b5bf4db9daa6"),
	), nil)
	if err != nil {
		panic(err)
	}

	req.Header.Set("X-MBX-APIKEY", "428633216dd2c20650dead8f58a236c9ba8f5547a2b9ae9faa7d301d81d5a908")

	client := &http.Client{}

	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)
	// fmt.Println("Status:", resp.Status)
	// fmt.Println("Body:", string(body))

	var jsonResp map[string]any

	json.Unmarshal(body, &jsonResp)

	return ctx.JSONResponse(jsonResp, resp.StatusCode)
}

func signature(message string, secret string) string {
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(message))
	return hex.EncodeToString(mac.Sum(nil))
}
