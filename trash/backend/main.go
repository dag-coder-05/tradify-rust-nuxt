package main

import (
	"backend/constants"
	"backend/databases"
	"backend/middlewares"
	"backend/tasks"

	AUTH "backend/auth"
	API "backend/interface"
	RESOURCES "backend/resources"

	"github.com/atreugo/cors"
	"github.com/lpernett/godotenv"
	"github.com/savsgio/atreugo/v11"
)

func init() {
	godotenv.Load(".env")
}

func main() {
	constants.Init()
	databases.Init()
	defer databases.PgxPool.Close()
	go tasks.Worker()

	server := atreugo.New(atreugo.Config{
		NoDefaultDate:                 true,
		NoDefaultContentType:          true,
		NoDefaultServerHeader:         true,
		DisableHeaderNamesNormalizing: true,
		Name:                          "Penis",
		Addr:                          constants.BACKEND_HOST,
		NotFoundView: func(ctx *atreugo.RequestCtx) error {
			return ctx.TextResponse("☠️☠️☠️")
		},
	})

	server.UseAfter(cors.New(cors.Config{
		AllowedOrigins:   []string{constants.FRONTEND_URL},
		AllowedMethods:   []string{"GET", "POST", "PATCH", "DELETE"},
		AllowCredentials: true,
		AllowMaxAge:      5600,
	}))

	server.POST("/auth/login", AUTH.Login)
	server.POST("/auth/logout", AUTH.Logout)
	server.POST("/auth/register", AUTH.Register)

	server.UseBefore(middlewares.Cookie)

	server.GET("/auth/check", AUTH.Check)

	server.GET("/resources/user", RESOURCES.User)
	server.POST("/resources/trades", RESOURCES.Trades)

	server.PATCH("/interface/users", API.UsersChange)
	server.POST("/interface/keys", API.KeysCreate)
	server.DELETE("/interface/keys", API.KeysDelete)
	server.POST("/interface/trades", API.TradesCreate)
	server.PATCH("/interface/trades", API.TradesChange)
	server.POST("/interface/order", API.NewOrder)

	if err := server.ListenAndServe(); err != nil {
		panic(err)
	}
}
