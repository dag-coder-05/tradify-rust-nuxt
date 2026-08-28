package databases

import (
	"context"
	"fmt"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
)

var PgxPool *pgxpool.Pool

func Init() {
	var err error

	PgxPool, err = pgxpool.New(context.Background(), os.Getenv("DATABASE_URL"))
	if err != nil {
		panic(err)
	}

	var hello string

	if err = PgxPool.QueryRow(context.Background(), "SELECT 'норм'").Scan(&hello); err != nil {
		panic(err)
	}

	fmt.Println(hello)
}
