# IPO Admin API

## Overview
The IPO Admin API is a RESTful API built with Node.js and Express.js, designed to manage Initial Public Offerings (IPOs). It includes features for JWT authentication, document uploads, and a PostgreSQL database for data storage.

## Features
- JWT authentication for secure access
- CRUD operations for managing IPOs
- File uploads for RHP/DRHP PDF documents
- PostgreSQL as the database

## Project Structure
```
ipo-admin-api
├── src
│   ├── controllers          # Contains controllers for handling requests
│   ├── middleware           # Contains middleware for authentication and file uploads
│   ├── models               # Contains database models
│   ├── routes               # Contains route definitions
│   ├── utils                # Contains utility functions
│   ├── uploads              # Directory for storing uploaded documents
│   └── app.js               # Entry point of the application
├── config                   # Configuration files
│   └── db.js                # Database connection configuration
├── package.json             # NPM package configuration
├── .env                     # Environment variables
└── README.md                # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd ipo-admin-api
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your environment variables:
   ```
   DATABASE_URL=your_postgresql_database_url
   JWT_SECRET=your_jwt_secret
   ```

4. Run the application:
   ```
   npm start
   ```

## API Endpoints
### Authentication
- **POST /api/auth/login**: Log in and receive a JWT token.
- **POST /api/auth/logout**: Log out and invalidate the JWT token.

### IPO Management
- **GET /api/ipos**: Retrieve all IPOs.
- **POST /api/ipos**: Create a new IPO.
- **GET /api/ipos/:id**: Retrieve a specific IPO by ID.
- **PUT /api/ipos/:id**: Update an existing IPO by ID.
- **DELETE /api/ipos/:id**: Delete an IPO by ID.

## Usage Examples
### Login
```bash
curl -X POST http://localhost:3000/api/auth/login -d '{"username": "user", "password": "pass"}' -H "Content-Type: application/json"
```

### Create IPO
```bash
curl -X POST http://localhost:3000/api/ipos -H "Authorization: Bearer <token>" -d '{"companyName": "TechVision", "sector": "Technology", ...}' -H "Content-Type: application/json"
```

## License
This project is licensed under the MIT License.