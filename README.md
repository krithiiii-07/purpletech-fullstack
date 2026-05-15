# PurpleTech — Full Stack Setup Guide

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

---

## Step 1 — Frontend (React/Vite)

```bash
npm create vite@latest . -- --template react
npm install react-router-dom react-hot-toast
```

Copy the 4 src/ files into your project's src/ folder.
Copy vite.config.js into the project root.
Clear src/index.css completely.

---

## Step 2 — Backend (Express + MongoDB)

```bash
cd server
npm install
cp .env.example .env
```

Edit server/.env:
```
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/purpletech?retryWrites=true&w=majority
PORT=5000
CLIENT_URL=http://localhost:5173
```

Get a free MongoDB Atlas cluster at https://cloud.mongodb.com

---

## Step 3 — Run both servers

Terminal 1 — Backend:
```bash
cd server
npm run dev
```
Should print:
```
MongoDB connected
Server running on http://localhost:5000
```

Terminal 2 — Frontend:
```bash
npm run dev
```
Open http://localhost:5173

---

## API Endpoints

| Method | URL                               | Description                |
|--------|-----------------------------------|----------------------------|
| POST   | /api/contact                      | Save a new enquiry         |
| GET    | /api/contact/getContactInfo       | Fetch all enquiries        |

POST /api/contact body:
```json
{ "fullName": "Priya Sharma", "email": "priya@co.com", "description": "Need a React Native app." }
```

GET /api/contact/getContactInfo response:
```json
{ "success": true, "count": 1, "data": [ { "_id": "...", "fullName": "...", "email": "...", "description": "...", "createdAt": "..." } ] }
```

---

## Routes

| URL     | Page                        |
|---------|-----------------------------|
| /       | Landing page                |
| /admin  | Admin dashboard (no login)  |

---

## Production deployment

Set VITE_API_URL in your frontend host (Vercel/Netlify) to your hosted
backend URL (e.g. https://purpletech-api.onrender.com).
The Vite proxy only works in local development.
