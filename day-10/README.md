# Smart Facility Management System

## Project Overview
The **Smart Facility Management System** is a web-based application designed to manage facilities, monitor cleanliness, record inspections, and track maintenance complaints. It provides a centralized dashboard to help administrators monitor facility conditions and manage daily operations.

## Key Features

### 1. Dashboard
- Displays total facilities, inspections, and complaints.
- Shows average cleanliness.
- Provides complaint status summaries.
- Displays facility overview and statistics.

### 2. Facility Management
- View all registered facilities.
- Search facilities.
- Filter facilities by status.
- View facility details.

### 3. Inspection Management
- View inspection history.
- Add new facility inspections.
- Record inspector name, inspection date, cleanliness score, odor score, and remarks.
- Store inspection records in MySQL.

### 4. Complaint Management
- View registered complaints.
- Create new complaints.
- Set complaint priority (Low, Medium, High).
- Update complaint status (Pending, In Progress, Resolved).
- Persist complaint updates in MySQL.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL 8.0 |
| API Integration | Axios, REST API |
| Routing | React Router |
| Icons | Lucide React |
| Development Tools | VS Code, MySQL Workbench, Postman / Browser |

## Project Structure

```text
final-project/
├── frontend/
│   └── src/
│       ├── pages/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── database/
│   └── schema.sql
├── ml/
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MySQL Server 8.0 or later
- MySQL Workbench
- Visual Studio Code

### 1. Database Setup

1. Open MySQL Workbench.
2. Execute the SQL script in `database/schema.sql`.
3. Confirm that the database `facility_management_db` and its tables are created.

### 2. Backend Setup

Open a terminal inside the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and enter your MySQL connection details:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=facility_management_db
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |
| GET | `/api/facilities` | Retrieve all facilities |
| GET | `/api/facilities/:id` | Retrieve facility details |
| GET | `/api/inspections` | Retrieve inspection history |
| POST | `/api/inspections` | Create an inspection |
| GET | `/api/complaints` | Retrieve complaints |
| POST | `/api/complaints` | Create a complaint |
| PATCH | `/api/complaints/:id/status` | Update complaint status |

## Database Tables

- **facilities:** Stores facility details, location, cleanliness score, and status.
- **inspections:** Stores inspection records, inspector details, cleanliness and odor scores, and remarks.
- **complaints:** Stores complaint details, priority, and status.

## Project Objective

The objective is to simplify facility monitoring and maintenance operations through a centralized web application with database connectivity and REST API integration.

## Future Enhancements

- User authentication and role-based access.
- Inspection reports and analytics.
- Email notifications for complaints.
- Advanced cleanliness trend analysis.
- Machine learning-based hygiene risk prediction.

## Developer

**Anchal Yadav**

B.E. Computer Science and Engineering

College of Engineering & Technology, Akola
