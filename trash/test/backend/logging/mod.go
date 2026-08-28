package logging

import (
	"backend/constants"
	"backend/databases"
	"context"
	"fmt"
)

func Logus(source, msg string) {
	if constants.PROD {
		databases.PgxPool.Exec(context.Background(), "INSERT INTO errors (source, msg) VALUES ($1, $2)", source, msg)
	} else {
		fmt.Println(source, msg)
	}
}
