
# FixMyStreet

FixMyStreet is a web application that allows users to report and manage street-related issues such as potholes, broken streetlights, and other public infrastructure problems. The application uses **Azure Cosmos DB** for data storage and **Azure Blob Storage** for image uploads.

---

## Table of Contents

1. [Features](#features)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Project Structure](#project-structure)
5. [API Endpoints](#api-endpoints)
6. [License](#license)

---

## Features

- **User Authentication and Authorization**: Secure user login and signup with JWT-based authentication.
- **Report and Manage Issues**: Users can report street-related issues and track their status.
- **Image Uploads**: Upload images to provide visual context for reported issues.
- **Admin Panel**: Admins can manage all reported issues and user accounts.

---

## Prerequisites

Before running the application, ensure you have the following:

- **Go 1.16 or later**: [Download Go](https://golang.org/dl/)
- **Azure Cosmos DB Account**: Set up a Cosmos DB instance for data storage.
- **Azure Blob Storage Account**: Configure Blob Storage for image uploads.

---

## Installation

1. **Clone the Repository**:
   ```sh
   git clone https://github.com/yourusername/FixMyStreet.git
   cd FixMyStreet
   ```

2. **Install Dependencies**:
   ```sh
   go mod tidy
   ```

3. **Set Up Environment Variables**:
   - Create a `secret.yml` file in the `server` directory based on the `secret.yml.template` file:
     ```yaml
     AZURE_COSMOSDB_PRIMARY_KEY: YOUR_KEY
     JWT:
       PRIVATE_KEY: "your-secret-key"
     ```
   - Replace `YOUR_KEY` with your actual Azure Cosmos DB primary key and set a secure `JWT.PRIVATE_KEY`.

4. **Run the Application**:
   ```sh
   go run main.go
   ```

---

## Project Structure For Server

```
FixMyStreet/
├── server/
├── cdn
│   ├── azure_blob.go
│   └── upload.go
├── config
│   ├── init.go
│   └── viper.go
├── config.yaml
├── controllers
│   ├── auth.go
│   ├── delete.complaints.go
│   ├── get.complaints.go
│   ├── login.auth.go
│   ├── post.complaints.go
│   ├── put.complaints.go
│   └── signup.auth.go
├── database
│   ├── auth.db.go
│   ├── complaints.db.go
│   ├── config.cosmos.go
│   ├── database.go
│   ├── query.complaints.go
│   ├── query.cosmo.go
│   └── utils.db.go
├── go.mod
├── go.sum
├── main.go
├── middleware
│   ├── admin.go
│   ├── authenticator.go
│   ├── cors.go
│   └── jwt.go
├── models
│   └── user.go
├── routes
│   └── auth.go
├── secret.yml
├── secret.yml.template
└── utils
    └── hash.go

```

---

## API Endpoints

### Authentication
- **POST `/api/auth/login`**: User login.
- **POST `/api/auth/signup`**: User signup.
- **GET `/api/auth/users`**: Get all users (admin only).

### Complaints
- **POST `/api/complaints/create`**: Create a new complaint (authenticated users).
- **GET `/api/complaints/all`**: Get all complaints (admin only).
- **GET `/api/complaints/user/:id`**: Get complaints by user ID (authenticated users).
- **GET `/api/complaints/complaint/:id`**: Get a specific complaint by ID (authenticated users).
- **PUT `/api/complaints/update/:id`**: Update a complaint by ID (authenticated users).
- **DELETE `/api/complaints/delete/:id`**: Delete a complaint by ID (authenticated users).

---

## License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

This `README.md` provides a clear and concise overview of the project, installation steps, and API documentation. Adjust the content as needed to fit your specific project details.