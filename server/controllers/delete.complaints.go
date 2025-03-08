package controllers

import (
	"context"
	"fixmystreet/database"
	"fmt"
	"log"
	"net/http"

	"github.com/Azure/azure-sdk-for-go/sdk/data/azcosmos"
	"github.com/gin-gonic/gin"
)

func DeleteComplaint(c *gin.Context) {

	user, exists := c.Get("userID")
	if !exists {
		log.Println("Unauthorized")
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}
	complaintID := c.Param("id")
	// Delete the complaint using the ID and userID (partition key)
	pk := azcosmos.NewPartitionKeyString(user.(string))
	item, err := database.DB.ComplaintClient.DeleteItem(context.TODO(), pk, complaintID, nil)
	if err != nil {
		log.Printf("Failed to delete complaint: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete complaint"})
		return
	}
	fmt.Printf("Deleted item: %v\n", item)

	fmt.Printf("Delete complaint handler called")
	c.JSON(http.StatusOK, gin.H{"message": "Complaint deleted successfully"})
}


