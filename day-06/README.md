# Day 6 – TypeScript and React

## Overview
Day 6 focuses on learning TypeScript and React by building a component-based Employee Management Dashboard.

## 1. TypeScript

Topics covered:
- Primitive types
- Arrays and objects
- Interfaces and type aliases
- Union types and enums
- Optional properties
- Functions
- Classes
- Generics
- Type narrowing and type guards

## 2. React Employee Management Dashboard

Developed an Employee Management Dashboard using React, TypeScript, HTML and CSS.

### Features
- Display total employees
- Calculate average salary
- Display department count
- Employee listing
- Search employees by name
- Filter by department
- Sort by name and salary
- Add new employees
- Edit employee details
- Delete employees
- View individual employee details
- Form validation
- Reusable React components
- Custom useEmployees hook

## 3. API Integration

Integrated the React application with JSON Server.

**API Endpoint:** `http://localhost:5000/employees`

Operations:
- GET – Fetch employees
- POST – Add employees
- PUT – Update employee details
- DELETE – Remove employees

## 4. Technologies Used

- TypeScript
- React.js
- Vite
- HTML5
- CSS3
- Node.js
- npm
- JSON Server
- Git and GitHub

## 5. Project Structure

```text
day-06/
├── typescript/
│   ├── basics/
│   ├── exercises/
│   ├── dist/
│   ├── package.json
│   └── tsconfig.json
│
├── react-app/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── App.tsx
│   ├── db.json
│   ├── package.json
│   └── ...
│
└── README.md
```

## 6. How to Run the Project

### Start React Application

```bash
cd react-app
npm install
npm run dev
```

### Start JSON Server

Open another terminal:

```bash
cd react-app
npx json-server --watch db.json --port 5000
```

React application: `http://localhost:5173`

API endpoint: `http://localhost:5000/employees`

## Conclusion

Successfully completed Day 6 by practising TypeScript fundamentals and developing a React-based Employee Management Dashboard with API integration and CRUD operations.