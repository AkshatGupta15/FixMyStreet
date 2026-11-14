# FixMyStreet

A complaint management system for civic issues such as potholes, broken streetlights and overflowing drains. Citizens report a problem with a photo and its location, and admins track it from Pending to Resolved.

React frontend, Go backend, Azure Cosmos DB, Azure Blob Storage and an Azure Function for statistics, shipped with Docker.

**Live demo:** https://akshatgupta15.github.io/FixMyStreet/

The demo runs the real frontend with sample data kept in your browser, so no backend is needed. Sign in with any email and password. An email that starts with `admin` (for example `admin@demo.dev`) opens the admin view.

[![Deploy demo](https://github.com/AkshatGupta15/FixMyStreet/actions/workflows/pages.yml/badge.svg)](https://github.com/AkshatGupta15/FixMyStreet/actions/workflows/pages.yml)

## Screenshots

### Complaints board
Citizens see their own complaints. Admins see every complaint.

![Complaints board](UI_DEMO/images/1.png)

### Analytics
Counts by status, category and village, served by an Azure Function.

![Analytics dashboard](UI_DEMO/images/2.png)

### Reporting
All complaints in a searchable, paginated table.

![Reporting table](UI_DEMO/images/3.png)

### Complaint details and editing
Citizens can edit everything except the status. Only admins can change the status.

<p align="center">
  <img src="UI_DEMO/images/10.png" width="49%" alt="Complaint details">
  <img src="UI_DEMO/images/11.png" width="49%" alt="Editing a complaint">
</p>

### Reporting a new complaint
A three-step form: details, location, then a photo.

<p align="center">
  <img src="UI_DEMO/images/4.png" width="32%" alt="Step 1: details">
  <img src="UI_DEMO/images/6.png" width="32%" alt="Step 2: location">
  <img src="UI_DEMO/images/5.png" width="32%" alt="Step 3: photo upload">
</p>

### Sign up and login

<p align="center">
  <img src="UI_DEMO/images/8.png" width="49%" alt="Sign up">
  <img src="UI_DEMO/images/9.png" width="49%" alt="Login">
</p>

A full walkthrough video is in [UI_DEMO/Demo_Video.mov](UI_DEMO/Demo_Video.mov).

## Features

- Report a complaint with title, description, category, coordinates, village, street and a photo
- Photos are uploaded to Azure Blob Storage
- JWT authentication with two roles: citizens manage their own complaints, admins manage all of them and set the status
- Status workflow: Pending, In Progress, Resolved, Closed
- Analytics by status, category and village from an Azure Function (`azure_func/`)
- Searchable, paginated reporting table
- One-command Docker deployment with `deploy.sh`

## Architecture

```
React + Vite (port 3000)
   |  REST + JWT
   v
Go API, Gin (port 8080) ----> Azure Cosmos DB (users, complaints)
   |
   +------------------------> Azure Blob Storage (complaint photos)

Azure Function /api/GetStats ----> reads Cosmos DB, returns aggregated counts
```

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, Material Tailwind, Chakra UI, Zustand, React Router |
| Backend | Go, Gin, Viper (config), Logrus (logging), JWT |
| Data | Azure Cosmos DB, Azure Blob Storage |
| Serverless | Azure Functions (Python) |
| Delivery | Docker, shell deploy script, GitHub Pages for the demo |

## API

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Get a JWT |
| GET | `/api/auth/whoami` | Current user |
| GET | `/api/auth/users` | All users |
| POST | `/api/complaints/create` | Create a complaint (multipart, with photo) |
| GET | `/api/complaints/all` | Own complaints, or all of them for an admin |
| GET | `/api/complaints/complaint/:id` | One complaint |
| PUT | `/api/complaints/:id` | Update a complaint (status: admin only) |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `GetStats` (Azure Function) | Counts by status, category and village |

## Run locally

Requirements: Node 20+, Go 1.23+, and an Azure Cosmos DB account and Storage account.

```bash
git clone https://github.com/AkshatGupta15/FixMyStreet.git
cd FixMyStreet

# Backend secrets (git-ignored)
cp server/secret.yml.template server/secret.yml   # then fill in your keys
# Account names and database name live in server/config.yaml

# Frontend settings
cp .env.example .env

# Backend
cd server && go run main.go

# Frontend, in another terminal
npm install && npm run dev        # http://localhost:3000
```

To run only the frontend with sample data, set `VITE_DEMO=true` in `.env`.

### Docker

```bash
./deploy.sh                      # local, API at http://localhost:8080
PROD_HOST=http://<server-ip> ./deploy.sh 1   # on a server
```

### Sample data

`scripts/submit_complaints.sh` creates 16 sample complaints with photos from `scripts/images/`. Get a token first with `scripts/login.sh` (it reads `PASSWORD` from the environment).

## Demo deployment

`.github/workflows/pages.yml` builds the frontend with `VITE_DEMO=true` and publishes it to GitHub Pages on every push to `main`. In that build `src/demo/mockApi.js` answers the API calls in the browser, so the hosted demo needs no server.

## Project structure

```
src/            React app (pages, components, hooks, stores)
src/demo/       In-browser API used by the GitHub Pages demo
server/         Go API (routes, controllers, database, middleware, cdn)
azure_func/     Azure Function for statistics
scripts/        Login and sample-data scripts
UI_DEMO/        Screenshots and walkthrough video
deploy.sh       Docker build and run
```
