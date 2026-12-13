# Day 7 – Employee Management System

## Project Overview

A full-stack Employee Management System developed using Next.js, TypeScript, Node.js and Express.js.

The application allows users to manage employee records through a web interface connected to a RESTful API.

## Features

- View all employees
- View employee details by ID
- Add new employees
- Update existing employee details
- Delete employee records
- REST API integration
- Form handling and validation
- Responsive user interface

## Technologies Used

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- JavaScript
- REST API
- CORS
- dotenv

## Project Structure

```text
day-07/
├── nextjs-app/
│   └── src/
│       └── app/
│           └── employees/
│               ├── page.tsx
│               ├── create/
│               │   └── page.tsx
│               └── [id]/
│                   └── page.tsx
│
├── node-api/
│   ├── controllers/
│   │   └── employeeController.js
│   ├── models/
│   │   └── employeeModel.js
│   ├── routes/
│   │   └── employeeRoutes.js
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Add new employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Start the Backend

```bash
cd day-07/node-api
npm install
npm run dev
```

Backend URL: `http://localhost:5001`

### 3. Start the Frontend

Open another terminal:

```bash
cd day-07/nextjs-app
npm install
npm run dev
```

Frontend URL: `http://localhost:3000`

## Testing

The following operations were successfully tested:

- Fetching all employee records
- Fetching an employee by ID
- Adding a new employee
- Updating employee information
- Deleting an employee
- Connecting the Next.js frontend with the Express backend

## Current Data Storage

Employee records are currently stored in an in-memory JavaScript array. Data resets when the backend server restarts. Database persistence is not implemented in this version.

## Learning Outcomes

- Understanding Next.js App Router
- Building RESTful APIs with Express.js
- Implementing CRUD operations
- Connecting frontend and backend applications
- Handling HTTP requests using Fetch API
- Managing application state with React Hooks
- Organizing code using MVC-style architecture

## Author

**Anchal Yadav**

Day 7 – PugArch Technical Training Internship