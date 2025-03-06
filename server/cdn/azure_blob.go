package cdn

import (
	"fmt"
	"log"

	"github.com/Azure/azure-sdk-for-go/sdk/azidentity"
	"github.com/Azure/azure-sdk-for-go/sdk/storage/azblob"
	"github.com/spf13/viper"
)

var BlobClient *azblob.Client

func handleError(err error) {
	if err != nil {
		log.Fatal(err.Error())
	}
}

func InitBlobClient() {
	// accountName, ok := os.LookupEnv("AZURE_STORAGE_ACCOUNT_NAME")
	accountName := viper.GetString("AZURE_STORAGE_ACCOUNT_NAME")
	// accountName, ok := "fixmystreett", true
	if accountName == "" {
		panic("AZURE_STORAGE_ACCOUNT_NAME could not be found")
	}
	serviceURL := fmt.Sprintf("https://%s.blob.core.windows.net/", accountName)

	cred, err := azidentity.NewDefaultAzureCredential(nil)
	handleError(err)

	client, err := azblob.NewClient(serviceURL, cred, nil)
	handleError(err)
	fmt.Println("Blob client initialized successfully!")

	BlobClient = client
}
