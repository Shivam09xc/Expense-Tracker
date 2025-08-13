# SplitShare - Group Expense Sharing App

SplitShare is a full-stack mobile application that allows users to create groups, add expenses, and automatically calculate how much each person owes or is owed.

## Tech Stack

### Frontend
- React Native (Expo)
- React Navigation (Stack and Tab navigation)
- Axios for API requests
- AsyncStorage for local data persistence
- Expo Linear Gradient for UI effects
- Custom UI components with theming
- Google Fonts (Poppins & Montserrat)

### Backend
- Node.js
- Express
- MongoDB with Mongoose ODM
- JWT authentication
- bcrypt password hashing
- Environment variables for configuration

## Features

- **Authentication**: 
  - User registration and login with JWT tokens
  - Secure password hashing with bcrypt
  - Profile management

- **Groups**: 
  - Create groups with name and description
  - Generate unique invite codes
  - Join existing groups via invite codes
  - View group details and members

- **Expenses**: 
  - Add expenses with title, amount, description, and category
  - Automatic or custom splitting between group members
  - View all expenses in a group
  - Calculate balances (who owes whom)

- **UI/UX**: 
  - Modern, clean interface with gradient backgrounds
  - Responsive components with proper error handling
  - Intuitive navigation with bottom tabs
  - Consistent theming across the app

## Project Structure

```
/
├── frontend/         # React Native Expo app
├── backend/          # Node.js Express server
├── README.md         # Project documentation
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the provided `.env.example`:
   ```
   cp .env.example .env
   ```

4. Update the `.env` file with your MongoDB URI and JWT secret

5. Start the development server:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the provided `.env.example`:
   ```
   cp .env.example .env
   ```

4. Update the `.env` file with your backend API URL

5. Start the Expo development server:
   ```
   npm start
   ```

6. Use the Expo Go app on your mobile device to scan the QR code, or press 'a' to open in an Android emulator or 'i' for iOS simulator

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login a user
- `GET /api/auth/profile` - Get user profile

### Groups
- `POST /api/groups` - Create a new group
- `GET /api/groups` - Get all groups for current user
- `GET /api/groups/:id` - Get a specific group
- `POST /api/groups/join` - Join a group with invite code

### Expenses
- `POST /api/expenses` - Create a new expense
- `GET /api/expenses/:groupId` - Get all expenses for a group
- `GET /api/expenses/detail/:id` - Get a specific expense

## License

This project is licensed under the MIT License.

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on `.env.example`

4. Start the Expo development server:
   ```
   npx expo start
   ```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token

### Groups
- `POST /groups` - Create a new group
- `POST /groups/join` - Join a group via invite link
- `GET /groups/:id` - Get group details including members

### Expenses
- `POST /expenses` - Add a new expense
- `GET /expenses/:groupId` - Get all expenses in a group

## License

MIT