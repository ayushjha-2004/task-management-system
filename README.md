# Task Management App (Real-Time)

## Overview
A full-stack task management application with real-time updates. Users can create, update, and delete tasks, and all changes are synchronized instantly across connected clients using WebSocket.

## Tech Stack
- Frontend: React
- Backend: Node.js, Express
- Database: PostgreSQL
- Real-time: Socket.io

## Features
- CRUD operations for tasks
- Task status tracking (pending, in-progress, completed)
- Real-time updates without page refresh
- RESTful APIs with proper error handling

## How to Run

### Backend
```bash
cd backend
npm install
npx nodemon index.js
```

### Frontend
```bash
cd frontend
npm install
npm start
