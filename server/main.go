package main

import (
	"context"
	"fixmystreet/cdn"
	"fixmystreet/config"
	"fixmystreet/database"
	"fixmystreet/middleware"
	"fixmystreet/routes"
	"fmt"
	"log"
	"net/http"
	"strings"
	"time"

	"github.com/Azure/azure-sdk-for-go/sdk/storage/azblob"
	"github.com/gin-gonic/gin"
	"github.com/spf13/viper"
)

const (
	readTimeout  = 5 * time.Second
	writeTimeout = 10 * time.Second
)

func handleError(err error) {
	if err != nil {
		log.Fatal(err.Error())
	}
}

func main() {
	fmt.Println("Starting FixMyStreet Server...")

	// Initialize the configuration
	config.InitConfig()

	// Initialize the BlobClient
	cdn.InitBlobClient()

	//Initialize the CosmosDB
	database.InitCosmoDB()

	PORT := viper.GetString("PORT")
	if PORT == "" {
		PORT = "8081"
	}
	// PORT := "8080"
	r := gin.New()
	r.Use(middleware.CORS())
	// r.Use(gin.CustomRecovery(recoveryHandler))
	r.Use(gin.Logger())

	routes.Router(r)

	server := &http.Server{
		Addr:         ":" + PORT,
		Handler:      r,
		ReadTimeout:  readTimeout,
		WriteTimeout: writeTimeout,
	}
	// Start the server
	fmt.Printf("Server running on port %s\n", PORT)
	if err := server.ListenAndServe(); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}

	// database.InsertDummyUser("4", "Ak5@dev.com")

	// fileSize := 8 * 1024 * 1024
	// fileName := "test_upload_file.txt"
	// fileData := make([]byte, fileSize)
	// err := os.WriteFile(fileName, fileData, 0666)
	// handleError(err)

	// fileHandler, err := os.Open(fileName)
	// handleError(err)

	// // close the file after it is no longer required.
	// defer func(file *os.File) {
	// 	err = file.Close()
	// 	handleError(err)
	// }(fileHandler)

	// // delete the local file if required.
	// defer func(name string) {
	// 	err = os.Remove(name)
	// 	handleError(err)
	// }(fileName)

	// client := database.GetServiceClientTokenCredential("https://fixmystreett.blob.core.windows.net/")
	// uploadBlobStream(client, "images", "test.txt")
}

// func setupDatabase() error {

// 	containerName := "users"
// 	// Define container properties
// 	containerProps := azcosmos.ContainerProperties{
// 		ID: containerName,
// 		PartitionKeyDefinition: azcosmos.PartitionKeyDefinition{
// 			Paths: []string{"/email"}, // Partition key based on the "email" field
// 		},
// 	}

// 	// Check if the container exists
// 	container, err := database.DBClient.NewContainer(containerName)
// 	if err != nil {
// 		return fmt.Errorf("failed to get container: %w", err)
// 	}

// 	// Create the container if it doesn't exist
// 	_, err = container.Read(context.TODO(), nil)
// 	if err != nil {
// 		_, err = database.DBClient.CreateContainer(context.TODO(), containerProps, nil)
// 		if err != nil {
// 			return fmt.Errorf("failed to create container: %w", err)
// 		}
// 		fmt.Println("Container created successfully!")
// 	}

// 	// Insert a sample user
// 	user := models.User{
// 		Id:       "1",
// 		Name:     "John Doe",
// 		Email:    "john@example.com",
// 		Password: "password123",
// 	}

// 	partitionKey := azcosmos.NewPartitionKeyString(user.Email)
// 	ctx := context.TODO()

// 	userData, err := json.Marshal(user)
// 	if err != nil {
// 		return fmt.Errorf("failed to marshal user data: %w", err)
// 	}

// 	_, err = container.UpsertItem(ctx, partitionKey, userData, nil)
// 	if err != nil {
// 		return fmt.Errorf("failed to insert user: %w", err)
// 	}

// 	fmt.Println("User inserted successfully!")
// 	return nil
// }

// primaryKey := "REDACTED"
func uploadBlobStream(client *azblob.Client, containerName string, blobName string) {
	data := "Hello, world!"
	blobContentReader := strings.NewReader(data)

	// Upload the file to the specified container with the specified blob name
	_, err := client.UploadStream(context.TODO(), containerName, blobName, blobContentReader, nil)
	if err != nil {
		fmt.Printf("Failed to upload blob: %v\n", err)
	}
}
