# O2C Order Release System

A simple full-stack web application to manage customer orders and automatically decide whether an order should be RELEASED, REVIEWED, or placed ON HOLD.

## Tech Stack
* **Frontend:** React + Vite
* **Backend:** Node.js + Express
* **Database:** MongoDB Atlas

## Getting Started

### 1. Installing Backend Dependencies
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Open the `backend/.env` file and replace the `MONGO_URI` value with your actual MongoDB Atlas connection string.
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

### 3. Starting the Backend
From the `backend` directory, start the server:
```bash
node server.js
```
The server will run on `http://localhost:5000`.

### 4. Installing Frontend Dependencies
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

### 5. Starting the React Frontend
From the `frontend` directory, start the Vite development server:
```bash
npm run dev
```
The frontend will typically run on `http://localhost:5173`. Open this URL in your browser to view the application.
