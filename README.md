# PurpleTech Full Stack Website

```
purpletech/
├── src/
│   ├── App.jsx
│   ├── ThemeContext.jsx
│   ├── PurpleTech.jsx
│   └── AdminDashboard.jsx
├── server/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── models/
│   │   └── Contact.model.js
│   ├── controllers/
│   │   └── contact.controller.js
│   └── routes/
│       └── contact.routes.js
├── vite.config.js
└── .env.example
```
A modern full-stack business website built with React, Node.js, Express, and MongoDB.  
This project includes a responsive frontend, backend API, and cloud database integration.

## Live Demo
Frontend: https://purpletech-fullstack.vercel.app  
Backend API: https://purpletech-fullstack.onrender.com  

## Features
- Responsive UI design
- Contact form with validation
- Backend API integration
- MongoDB database storage
- Admin dashboard
- Dark/light theme toggle
- Fully deployed online

## Tech Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Deployment: Vercel, Render

## Installation

### Frontend
```bash
npm install
npm run dev

## Backend
cd server
npm install
npm run dev
Environment Variables

Create .env inside server:

MONGO_URI=your_mongodb_connection_string
PORT=5000
CLIENT_URL=http://localhost:5173
