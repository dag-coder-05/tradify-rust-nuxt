package resources

import (
	"backend/databases"
	"backend/logging"

	"github.com/savsgio/atreugo/v11"
)

type user struct {
	Public *string `json:"public" db:"public"`
	Email  string  `json:"email" db:"email"`
	Name   string  `json:"name" db:"name"`
}

type Key struct {
	Phrase *string `json:"phrase,omitempty" db:"phrase"`
	Secret string  `json:"secret" db:"secret"`
	Public string  `json:"public" db:"public"`
	Title  string  `json:"title" db:"title"`
	EID    int8    `json:"eid" db:"eid"`
	ID     int     `json:"id" db:"id"`
}

func User(ctx *atreugo.RequestCtx) error {
	uid := ctx.UserValue("uid").(string)

	type result struct {
		user *user
		keys []Key
		err  error
	}

	buffer := make(chan result)

	go func() {
		var u user
		err := databases.PgxPool.QueryRow(ctx, "SELECT name, email, public FROM users WHERE id = $1", uid).Scan(&u.Name, &u.Email, &u.Public)
		buffer <- result{user: &u, err: err}
	}()

	go func() {
		rows, err := databases.PgxPool.Query(ctx, "SELECT id, eid, title, public, secret, phrase FROM keys WHERE uid = $1", uid)
		if err != nil {
			buffer <- result{err: err}
			return
		}
		defer rows.Close()

		var keys []Key

		for rows.Next() {
			var k Key
			if err := rows.Scan(&k.ID, &k.EID, &k.Title, &k.Public, &k.Secret, &k.Phrase); err != nil {
				buffer <- result{err: err}
				return
			}
			keys = append(keys, k)
		}

		buffer <- result{keys: keys}
	}()

	var (
		User *user
		Keys []Key
	)

	for range 2 {
		res := <-buffer
		if res.err != nil {
			logging.Logus("User --> 1", res.err)
			ctx.SetStatusCode(403)
			return nil
		}
		if res.user != nil {
			User = res.user
		} else {
			Keys = res.keys
		}
	}

	return ctx.JSONResponse([]any{User, Keys})
}
