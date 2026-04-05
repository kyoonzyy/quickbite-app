# QuickBite 🍔

QuickBite is an open-source, full-stack food delivery application designed to provide a modern, seamless ordering experience. It features a responsive frontend built with React and a robust backend powered by FastAPI.

## ✨ Features

- **Modern UI**: A responsive, glassmorphism-styled interface that feels premium.
- **Location-Aware**: Features user location tracking for delivery context.
- **Comprehensive Menu**: Easily browse restaurants and intricate menu items.
- **Secure Authentication**: JWT-based secure user registration and login.
- **Cart & Order Management**: Track your orders precisely.
- **RESTful API**: Fast and scalable web API built with FastAPI.

## 🛠 Tech Stack

- **Frontend**: React, React Router, Vite, Framer Motion, TailwindCSS (if applicable), Lucide React.
- **Backend**: Python 3, FastAPI, Uvicorn, SQLAlchemy, SQLite (default database).

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Python (3.9+)

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/kyoonzyy/quickbite-app.git
cd quickbite-app
```

#### 2. Backend Setup
Create a virtual environment and install dependencies:
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

*(Optional) Generate seed data if needed:*
```bash
python seed.py
```

#### 3. Frontend Setup
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

### Running the App

You will need to run both the backend API and the frontend server.

**Starting the Backend:**
```bash
# From the root directory (with venv activated)
uvicorn main:app --reload
```
The API will be available at `http://localhost:8000`. You can view the automatically generated Swagger API documentation at `http://localhost:8000/docs`.

**Starting the Frontend:**
```bash
# From the frontend directory
npm run dev
```
The web application will be available at `http://localhost:5173`.

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

Please see `CONTRIBUTING.md` for our contribution guidelines.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🚸 Code of Conduct

Please note that this project is released with a Contributor Code of Conduct. By participating in this project you agree to abide by its terms. See `CODE_OF_CONDUCT.md`.
