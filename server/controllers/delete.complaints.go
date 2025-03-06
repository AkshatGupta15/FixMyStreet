package controllers

import (
	"fmt"

	"github.com/gin-gonic/gin"
)

func DeleteComplaint(c *gin.Context) {
	fmt.Printf("Delete complaint handler called")
}
