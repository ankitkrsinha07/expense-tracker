# 💸 Expense Tracker

A full-stack expense tracking application where users can register, login, add expenses by category, and view spending statistics on a dashboard.

## 🔗 Live Demo

> Coming soon after deployment

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt (password hashing)
- dotenv

### Frontend
- React 18 (Vite)
- React Router v6
- React Query (TanStack Query)
- React Hook Form
- Axios
- Tailwind CSS
- Context API

## ✨ Features

- User registration and login with JWT
- Password hashing with bcrypt
- Protected routes (frontend and backend)
- Add expenses with title, amount, category, date, notes
- Categories: Food, Transport, Shopping, Entertainment, Health, Other
- Dashboard with:
  - Total amount spent
  - Total expense count
  - Top spending category
  - Full expense list
- Delete expenses
- Automatic UI update after add/delete (React Query)
- Persistent login with localStorage
- Axios interceptor — auto-attaches token to every request
- 401 handling — auto-redirect to login on expired token

## 📁 Project Structure
expense-tracker/
│
├── backend/
│   ├── middleware/
│   │   └── protect.js
│   │
│   ├── models/
│   │   ├── expense.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── expenseRoutes.js
│   │
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
│
└── README.md

## 🚀 How to Run Locally

### Prerequisites
- Node.js v18+
- MongoDB installed and running

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```
MONGO_URI=mongodb://localhost:27017/expense_tracker
JWT_SECRET=your_secret_key_here
PORT=3000
```

Start the backend:

```bash
npm run dev
```

Backend runs on: `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 🔑 API Endpoints

### Auth
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /auth/register | Register new user | No |
| POST | /auth/login | Login and get token | No |
| GET | /auth/profile | Get logged in user | Yes |

### Expenses
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /expenses | Get all user expenses | Yes |
| POST | /expenses | Add new expense | Yes |
| DELETE | /expenses/:id | Delete expense | Yes |
| GET | /expenses/stats | Get spending stats | Yes |

## 📸 Screenshots

![Expense Tracker Dashboard](https://raw.githubusercontent.com/ankitkrsinha07/expense-tracker/main/image.png)

## 👤 Author

Ankit — Full Stack Developer
https://github.com/ankitkrsinha07