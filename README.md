# Docker Node.js MongoDB Project

## Project Overview

This project demonstrates a containerized application using Docker and Docker Compose.

The application consists of:
- Node.js Backend
- MongoDB Database
- Mongo Express

## Technologies Used

- Linux
- Node.js
- Express.js
- MongoDB
- Docker
- Docker Compose
- Git and GitHub

## Project Architecture

Client → Node.js Backend → MongoDB

Mongo Express is used to manage the MongoDB database through a web interface.

## Application URLs

- Backend: http://localhost:3001
- Backend API: http://localhost:3001/users
- Mongo Express: http://localhost:8083

## How to Run

Clone the repository:

    git clone https://github.com/arifVTL/docker-node-mongo-project.git

Enter the project directory:

    cd docker-node-mongo-project

Start containers:

    docker compose up -d --build

Check containers:

    docker compose ps

Stop containers:

    docker compose down

## Docker Features Implemented

- Custom Docker network
- Named Docker volume
- Dockerfile
- Docker Compose
- Environment variables
- .dockerignore
- .gitignore
- MongoDB data persistence
