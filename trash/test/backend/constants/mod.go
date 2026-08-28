package constants

import (
	"os"
)

var BACKEND_DOMAIN string
var BACKEND_HOST string
var FRONTEND_URL string
var SECRET []byte
var PROD bool

func Init() {
	BACKEND_DOMAIN = os.Getenv("BACKEND_DOMAIN")
	BACKEND_HOST = os.Getenv("BACKEND_HOST")
	FRONTEND_URL = os.Getenv("FRONTEND_URL")
	SECRET = []byte(os.Getenv("SECRET"))
	PROD = os.Getenv("PROD") == "true"
}
