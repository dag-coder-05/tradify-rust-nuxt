package validation

import (
	"github.com/go-playground/validator/v10"
)

var Validatus = validator.New(validator.WithRequiredStructEnabled())
