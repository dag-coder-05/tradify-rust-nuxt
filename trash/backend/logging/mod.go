package logging

import (
	"fmt"
)

func Logus(source string, err error) {
	fmt.Println(source, err.Error())
}
