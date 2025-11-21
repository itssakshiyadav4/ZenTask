ZenTask — Modern Task Management App

A full-stack, beautifully designed, authentication-enabled Task Management Web App.
ZenTask helps users add, edit, delete, filter, and organize tasks smoothly with a clean UI and secure backend.

🚀 Live Demo

🔗 Frontend (Vercel): https://zen-task-puce.vercel.app

🔗 GitHub Repo: https://github.com/itssakshiyadav4/ZenTask

📂 Project Structure
ZenTask/
│
├── frontend/     # Vite + React + TypeScript + Tailwind + ShadCN UI
└── backend/      # Node.js + Express + MongoDB + JWT Auth

🎨 Frontend (mindful-task-desk)
🛠️ Tech Stack

React + TypeScript

Vite

TailwindCSS

ShadCN UI

Framer Motion

React Query

React Router

⭐ Features

Modern task dashboard

Add / Edit / Delete tasks

Categories: work, study, personal

Priority levels: low, medium, high

Search & filters

Fully responsive

Smooth animations

Protected pages (requires login)

🔐 Backend (Node.js + Express + MongoDB)
🛠️ Tech Stack

Node.js + Express

MongoDB Atlas (Mongoose)

JWT Authentication

bcrypt password hashing

REST API

CORS support

📌 API Endpoints
🔑 Authentication
Method	Endpoint	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login and get JWT
📋 Tasks
Method	Endpoint	Description
GET	/api/tasks	Get all tasks
POST	/api/tasks	Create new task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task
🔧 Local Setup
1️⃣ Clone the Repo
git clone https://github.com/itssakshiyadav4/ZenTask.git
cd ZenTask

Backend Setup
cd backend
npm install

Create .env file
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key

Run Backend
npm run dev

Frontend Setup
cd frontend
npm install
npm run dev

🚀 Deployment
Frontend (Vercel)

Connect GitHub repo

Auto deploys on each push

Backend (Render / Railway / Vercel Serverless)

Add environment variables

Connect to MongoDB Atlas

Deploy API server

📌 Features Summary
✔ Authentication

Register, Login

JWT token storage

Protected routes

✔ Tasks

Add, Edit, Delete

Categories & priority

Overdue detection

Search + filters

✔ UI/UX

Smooth animations

Fully responsive

Modern design (ShadCN + Tailwind)

🤝 Contributing

Pull requests are welcome!
Feel free to improve UI, backend, or performance.

⭐ Support

If you like this project, consider giving it a ⭐ on GitHub — it motivates further development.
