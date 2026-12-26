# Cake Shop Backend Server

This is the backend server for the Cake Shop application.

## Setup Instructions

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the server directory with the following content:
   ```
   PORT=6900
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

The server will start on http://localhost:6900

## Available Endpoints

- `POST /api/customers/register` - Register a new customer
- `POST /api/customers/login` - Login customer
- `GET /api/health` - Health check endpoint

## Development

- The server uses in-memory storage for development
- For production, replace with a proper database
- JWT tokens are used for authentication
- Passwords are hashed using bcrypt 