# Day 9 – Facility Inspection Management System

## 1. Project Overview

The Facility Inspection Management System is a web-based application developed using Angular and Node.js. It helps manage facility information, record inspections, and monitor hygiene conditions through a dashboard.

The application uses REST APIs to connect the Angular frontend with the Node.js and Express backend.

## 2. Features Implemented

### Dashboard
- Displays total registered facilities.
- Displays total recorded inspections.
- Calculates average facility cleanliness score.
- Shows pending complaints as unavailable because the complaints API has not been implemented.
- Fetches dashboard data from backend APIs.

### Facility Management
- Displays all facilities.
- Searches facilities by name and location.
- Filters facilities by status.
- Sorts facilities by name and cleanliness score.
- Displays individual facility details.
- Fetches facility information through REST APIs.

### Inspection Management
- Provides an inspection submission form.
- Includes facility selection, inspector name, date, cleanliness score, odor score, and remarks.
- Implements form validation.
- Saves new inspections through the POST API.
- Displays inspection history using the GET API.

## 3. Technology Stack

**Frontend**
- Angular 22
- TypeScript
- HTML5
- CSS3
- Angular Reactive Forms
- Angular HttpClient

**Backend**
- Node.js
- Express.js
- JavaScript
- REST API
- CORS

**Development Tools**
- Visual Studio Code
- Postman
- Google Chrome
- Git and GitHub

## 4. Project Structure

```text
day-09/
│
├── angular-app/
│   └── src/
│       └── app/
│           ├── pages/
│           │   ├── dashboard/
│           │   ├── facilities/
│           │   └── inspections/
│           │
│           └── services/
│               ├── facility.service.ts
│               └── inspection.service.ts
│
├── api-integration/
│   ├── controllers/
│   │   ├── facilityController.js
│   │   └── inspectionController.js
│   │
│   ├── data/
│   │   ├── facilities.js
│   │   └── inspections.js
│   │
│   ├── routes/
│   │   ├── facilityRoutes.js
│   │   └── inspectionRoutes.js
│   │
│   └── server.js
│
└── README.md
```

## 5. Installation and Execution

### Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd api-integration
npm install
node server.js
```

Backend server:

```text
http://localhost:5002
```

### Frontend Setup

Open another terminal:

```bash
cd angular-app
npm install
npm start
```

Frontend application:

```text
http://localhost:4200
```

Keep both servers running while using the application.

## 6. REST API Endpoints

Base URL:

```text
http://localhost:5002
```

### Facility APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/facilities | Get all facilities |
| GET | /api/facilities/:id | Get facility by ID |

### Inspection APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/inspections | Get all inspections |
| POST | /api/inspections | Create a new inspection |

### Sample POST Request

```json
{
  "facility": "Cafeteria",
  "inspector": "Anchal Yadav",
  "date": "2026-12-24",
  "cleanliness": 8,
  "odor": 7,
  "remarks": "Cleaning completed successfully."
}
```

## 7. Testing and Verification

The following functionality was tested:

- Successfully retrieved all facilities using GET API.
- Successfully retrieved individual facility details.
- Successfully retrieved inspection records.
- Successfully created new inspection records using POST API.
- Verified API responses using Postman and Chrome.
- Verified Angular frontend and backend integration.
- Verified dashboard metrics using live API data.
- Tested facility search, filters, sorting, and details.
- Tested inspection form validation and submission.

### Verified Results

| Test | Result |
|---|---|
| Facilities API | Passed |
| Inspection GET API | Passed |
| Inspection POST API | Passed |
| Angular Facilities integration | Passed |
| Angular Inspections integration | Passed |
| Dashboard API integration | Passed |

## 8. Current Limitations

- Data is stored in in-memory JavaScript arrays.
- Records are not permanently stored in a database and reset when the backend process restarts.
- Pending complaints functionality has not yet been implemented.
- Authentication and authorization are not implemented.

## 9. Conclusion

The Day 9 Facility Inspection Management System successfully demonstrates Angular frontend development, Node.js backend development, REST API integration, TypeScript interfaces, reactive forms, and dynamic dashboard functionality.