package tasks

import (
	"backend/databases"
	"backend/logging"
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"sort"
	"strconv"
	"sync"
	"time"
)

type Task struct {
	KID string
}

type income struct {
	Time       int64  `json:"time"`
	Income     string `json:"income"`
	Symbol     string `json:"symbol"`
	IncomeType string `json:"incomeType"`
}

type order struct {
	Time   uint64  `json:"time"`
	Income float64 `json:"income"`
	Symbol string  `json:"symbol"`
}

type mergedIncome struct {
	Time    int64   `json:"time"`
	Income  float64 `json:"income"`
	Symbol  string  `json:"symbol"`
	Deposit float64 `json:"deposit"`
}

var Queue = make(chan Task, 1000)

func Worker() {
	for task := range Queue {
		var (
			eid     int8
			public  string
			secret  string
			balance float64
		)

		if err := databases.PgxPool.QueryRow(context.Background(),
			"SELECT eid, public, secret, balance FROM keys WHERE id = $1", task.KID).
			Scan(&eid, &public, &secret, &balance); err != nil {
			logging.Logus("Worker --> 1", err.Error())
			return
		}

		switch eid {
		case 11:
			incomeTypes := []string{"TRANSFER", "INTERNAL_TRANSFER", "INSURANCE_CLEAR", "AUTO_EXCHANGE"}
			startTime := time.Now().Add(-90 * 24 * time.Hour).UnixMilli()
			endTime := time.Now().UnixMilli()

			incomesCh := make(chan income, 10000)
			var incomes []income
			var wg sync.WaitGroup

			go func() {
				for inc := range incomesCh {
					incomes = append(incomes, inc)
				}
			}()

			for _, typ := range incomeTypes {
				wg.Add(1)
				go fetch(startTime, endTime, typ, secret, public, &wg, incomesCh)
			}

			wg.Wait()
			close(incomesCh)

			rows, err := databases.PgxPool.Query(context.Background(), "SELECT time, income, symbol FROM orders WHERE kid = $1", task.KID)
			if err != nil {
				logging.Logus("Worker --> 2", err.Error())
				return
			}
			defer rows.Close()

			var orders []order
			for rows.Next() {
				var o order
				if err := rows.Scan(&o.Time, &o.Income, &o.Symbol); err == nil {
					orders = append(orders, o)
				}
			}

			var merged []mergedIncome
			for _, inc := range incomes {
				parsedIncome, _ := strconv.ParseFloat(inc.Income, 64)
				merged = append(merged, mergedIncome{
					Time:   inc.Time,
					Income: parsedIncome,
					Symbol: inc.Symbol,
				})
			}
			for _, ord := range orders {
				merged = append(merged, mergedIncome{
					Time:   int64(ord.Time),
					Income: ord.Income,
					Symbol: ord.Symbol,
				})
			}

			sort.Slice(merged, func(i, j int) bool {
				return merged[i].Time < merged[j].Time
			})

			if _, err := databases.PgxPool.Exec(context.Background(), "DELETE FROM orders WHERE kid = $1", task.KID); err != nil {
				logging.Logus("Worker --> 3", err.Error())
				return
			}

			// Обратный отсчёт баланса и заполнение deposit
			for i := len(merged) - 1; i >= 0; i-- {
				balance -= merged[i].Income
				merged[i].Deposit = balance
			}

			fmt.Printf("len(merged): %v\n", len(merged))

			// for _, item := range merged {
			// 	fmt.Printf("time: %d, income: %.8f, symbol: %v, deposit: %.8f\n",
			// 		item.Time, item.Income, item.Symbol, item.Deposit)
			// }

			tx, err := databases.PgxPool.Begin(context.Background())
			if err != nil {
				logging.Logus("Worker --> 4", err.Error())
				return
			}
			defer tx.Rollback(context.Background())

			for _, m := range merged {
				if m.Deposit == 0 {
					continue
				}

				var vol, profit, oldDeposit float64

				err := tx.QueryRow(context.Background(),
					"SELECT vol, profit, deposit FROM trades WHERE kid = $1 AND entry_time = $2 AND symbol = $3",
					task.KID, m.Time, m.Symbol).Scan(&vol, &profit, &oldDeposit)
				if err != nil {
					// logging.Logus("Worker --> SELECT trades")
					continue
				}

				// Сложение с уже существующим депозитом
				newDeposit := oldDeposit + m.Deposit

				// Пересчёт
				leverage := vol / newDeposit
				percent := profit / newDeposit * 100

				_, err = tx.Exec(context.Background(),
					"UPDATE trades SET deposit = $1, leverage = $2, percent = $3 WHERE kid = $4 AND entry_time = $5 AND symbol = $6",
					newDeposit, leverage, percent, task.KID, m.Time, m.Symbol)
				if err != nil {
					logging.Logus("Worker --> UPDATE trades", err.Error())
					continue
				}
			}

			if err := tx.Commit(context.Background()); err != nil {
				logging.Logus("Worker --> tx commit", err.Error())
			}
		}
	}
}

// ——————————————————————————————————————————————————————————————————————

var client = &http.Client{Timeout: 60 * time.Second}

func sign(secret, query string) string {
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(query))
	return hex.EncodeToString(mac.Sum(nil))
}

func fetch(startTime, endTime int64, incomeType, secret, public string, wg *sync.WaitGroup, incomesCh chan<- income) {
	defer wg.Done()
	var recursive func(start int64)

	recursive = func(start int64) {
		ts := time.Now().UnixMilli()
		params := url.Values{}
		params.Set("incomeType", incomeType)
		params.Set("startTime", strconv.FormatInt(start, 10))
		params.Set("endTime", strconv.FormatInt(endTime, 10))
		params.Set("limit", "1000")
		params.Set("timestamp", strconv.FormatInt(ts, 10))
		params.Set("recvWindow", "60000")

		query := params.Encode()
		signature := query + "&signature=" + sign(secret, query)

		req, err := http.NewRequest("GET", "https://fapi.binance.com/fapi/v1/income?"+signature, nil)
		if err != nil {
			fmt.Println("request error:", err)
			return
		}
		req.Header.Set("X-MBX-APIKEY", public)

		resp, err := client.Do(req)
		if err != nil {
			fmt.Println("http error:", err)
			return
		}
		defer resp.Body.Close()

		fmt.Printf("[Binance] incomeType=%s, weight=%s\n", incomeType, resp.Header.Get("X-MBX-USED-WEIGHT-1M"))

		body, _ := io.ReadAll(resp.Body)
		var data []income
		if err := json.Unmarshal(body, &data); err != nil {
			fmt.Println("unmarshal error:", err)
			return
		}

		for _, item := range data {
			incomesCh <- item
		}

		if len(data) == 1000 {
			recursive(data[len(data)-1].Time)
		}
	}

	recursive(startTime)
}
