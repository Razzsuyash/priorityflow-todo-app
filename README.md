# PriorityFlow - Premium Full-Stack Todo Application

PriorityFlow is a modern, high-performance, and feature-rich task manager built to demonstrate a production-ready web application setup. 

Featuring a sleek custom dark mode theme, interactive dashboard metrics, inline editing, and advanced database integration, this project serves as a showcase of full-stack engineering practices.

## 🚀 Key Features

- 🔐 **JWT Token Authentication**: Secure register/login flows with encrypted password storage (bcrypt).
- 📊 **Real-time Analytics Dashboard**: Live metrics tracking task completions, pending work, and interactive completion progress bars.
- 🎨 **Premium Modern Design**: Built with customized HSL color systems, glassmorphic auth cards, smooth transitions, and responsive grid layouts.
- ✏️ **Interactive Inline Editing**: Update task titles, descriptions, due dates, and priority status directly inside the card without reloading.
- ⚡ **API Searching & Filtering**: Search and filter tasks by priority or completion state, with debounced network queries for latency efficiency.
- 🗄️ **Dual Database Adaptability**: Automatically connects to PostgreSQL in production environments but defaults to local SQLite fallback if Postgres is unavailable.

---

## 🛠️ Tech Stack

- **Backend**: FastAPI, Python 3.12, Uvicorn, SQLAlchemy ORM, Pydantic, Passlib.
- **Frontend**: React 18, Vite, React Router DOM, Lucide Icons, Vanilla CSS.
- **Database**: PostgreSQL (Dockerized) or SQLite (Local file fallback).
- **Deployment**: Docker Compose.

---

## 🚦 Getting Started

You can choose to spin up the application instantly using **Docker Compose** or run it **manually** for development purposes.

### Option 1: Running with Docker Compose (Recommended)

Make sure you have Docker installed and running on your machine:

1. Clone the repository and navigate to the project root.
2. Build and run the containers:
   ```bash
   docker-compose up --build
   ```
3. Once running, access the services:
   - **Frontend App**: [http://localhost:5173](http://localhost:5173)
   - **Backend API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)
   - **Backend Health Check**: [http://localhost:8000/api/health](http://localhost:8000/api/health)

---

### Option 2: Running Locally (Manual Setup with SQLite Fallback)

To run without Docker using SQLite as a local datastore:

#### 1. Setup Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy the environment variables:
   ```bash
   cp .env.example .env
   ```
   *(Leave the `DATABASE_URL` blank or commented out in `.env` to trigger the automatic SQLite database creation).*
5. Start the API server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The backend will run on [http://localhost:8000](http://localhost:8000).

#### 2. Setup Frontend
1. Navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   ```
2. Install npm modules:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on [http://localhost:5173](http://localhost:5173).

---

## 📡 API Routing Reference

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/register` | Create a new user account | ❌ |
| `POST` | `/api/auth/login-json` | Authenticate and return JWT token (JSON) | ❌ |
| `POST` | `/api/auth/login` | Authenticate via standard Form-Data | ❌ |
| `GET` | `/api/auth/me` | Fetch current user profiles |  |
| `GET` | `/api/todos` | List tasks (supports `completed`, `priority`, `search` query parameters) |  |
| `POST` | `/api/todos` | Add a new task |  |
| `GET` | `/api/todos/{id}` | Retrieve a specific task by ID |  |
| `PUT` | `/api/todos/{id}` | Update task title, description, priority, date, or completion state |  |
| `DELETE` | `/api/todos/{id}`| Remove task |  |
