# AtomGoal AI - Precision Performance Architecture

AtomGoal AI is a cutting-edge, AI-powered Goal Setting & Tracking Portal designed for enterprise teams. It leverages modern web technologies and AI to provide precise goal alignment, real-time analytics, and automated insights.

## 🚀 Features

- **AI Goal Optimization**: Convert simple goals into SMART (Specific, Measurable, Achievable, Relevant, Time-bound) goals automatically using AI.
- **Role-Based Dashboards**: 
  - **Employee**: Track personal goals, see weightage validation, and progress.
  - **Manager**: Review pending approvals, monitor team progress, and get AI-generated feedback suggestions.
  - **Admin**: System controls, audit logs, and shared KPI management.
- **AI Insights Hub**: Includes a predictive risk alert system and an AI Assistant Chatbot to help navigate data.
- **Premium UI/UX**: A beautiful light blue theme with soft stone text and vibrant blue highlights. Smooth staggered animations for lists and smooth transitions throughout.
- **Enterprise Security**: JWT-based authentication with role-based access control and CORS enabled for secure frontend-backend communication.

## 🛠 Tech Stack

### Frontend
- **Next.js 15+** (App Router)
- **Tailwind CSS v4** (Newest syntax with CSS-variable based theme)
- **Framer Motion** (For advanced, smooth micro-animations)
- **Lucide React** (For modern icons)

### Backend
- **FastAPI** (Python high-performance framework)
- **SQLAlchemy** (ORM for database interactions)
- **Alembic** (For database migrations)
- **Pydantic** (For data validation and schemas)
- **JWT** (For secure authentication)

## 📁 Project Structure

```text
AtomGoal AI/
├── frontend/             # Next.js Application
│   ├── src/
│   │   ├── app/         # App Router pages (Dashboard, AI Insights, etc.)
│   │   ├── components/  # Reusable UI components
│   │   └── mock/        # Mock data for testing
│   └── globals.css      # Tailwind v4 configuration and global styles
└── backend/              # FastAPI Application
    ├── app/
    │   ├── api/         # API Routers (v1)
    │   ├── models/      # SQLAlchemy Database Models
    │   ├── schemas/     # Pydantic Schemas
    │   └── db/          # Database connection setup
    └── alembic/          # Database migration files
```

## ⚙️ Setup and Installation

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run migrations to create the database:
   ```bash
   alembic upgrade head
   ```
4. Start the FastAPI server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The backend will be available at `http://localhost:8000`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`.

## 🔒 Environment & Security
- The backend uses JWT tokens for authentication.
- CORS is enabled to allow communication between `http://localhost:3000` and `http://localhost:8000`.
- Passwords are hashed using `passlib` with `bcrypt`.

## 🏆 Hackathon / Submission Note
This project was built with a strong focus on **UI/UX excellence** and **enterprise-grade architecture**. It features smooth animations, a modern light-blue aesthetic, and a fully connected API structure ready to scale.

---
© 2024 AtomGoal AI. Precision Performance Architecture.
