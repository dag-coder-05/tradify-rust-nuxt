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
	Keys   []key   `json:"keys"`
}

type key struct {
	EID    int8   `json:"eid" db:"eid"`
	ID     int    `json:"id" db:"id"`
	Title  string `json:"title" db:"title"`
	Public string `json:"public" db:"public"`
	Secret string `json:"secret" db:"secret"`
}

func User(ctx *atreugo.RequestCtx) error {
	uid := ctx.UserValue("uid").(string)

	type result struct {
		user *user
		keys []key
		err  error
	}

	buffer := make(chan result)

	go func() {
		var u user
		err := databases.PgxPool.QueryRow(ctx, "SELECT name, email, public FROM users WHERE id = $1", uid).Scan(&u.Name, &u.Email, &u.Public)
		buffer <- result{user: &u, err: err}
	}()

	go func() {
		rows, err := databases.PgxPool.Query(ctx, "SELECT id, eid, title, public, secret FROM keys WHERE uid = $1", uid)
		if err != nil {
			buffer <- result{err: err}
			return
		}
		defer rows.Close()

		var keys []key

		for rows.Next() {
			var k key
			if err := rows.Scan(&k.ID, &k.EID, &k.Title, &k.Public, &k.Secret); err != nil {
				buffer <- result{err: err}
				return
			}
			keys = append(keys, k)
		}

		buffer <- result{keys: keys}
	}()

	var User *user
	var Keys []key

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

	if Keys == nil {
		Keys = []key{}
	}

	User.Keys = Keys

	return ctx.JSONResponse(User)

}
