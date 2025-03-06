package controllers

import (
	"fixmystreet/database"
	"fixmystreet/middleware"
	"fixmystreet/models"
	"fixmystreet/utils"
	"net/http"

	"github.com/gin-gonic/gin"
)

func LoginHandler(c *gin.Context) {
	var req models.LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request payload"})
		return
	}
	// Find the user in the database
	foundUser, err := database.GetUserByEmail(req.Email)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found"})
		return
	}

	// Check the password (this is a placeholder; use proper password hashing in production)
	if !utils.ComparePasswords(foundUser.Password, req.Password) {
		c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": "Invalid Credentials"})
		return
	}

	token, err := middleware.GenerateToken(foundUser.Id, foundUser.Role, true)
	if err != nil {
		c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"role": foundUser.Role, "user_id": foundUser.Id, "token": token})

}
