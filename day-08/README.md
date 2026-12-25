# Day 8 – SQL and Laravel API Development

## Objective
To understand relational database concepts, practise SQL queries and develop RESTful CRUD APIs using Laravel and MySQL.

## Technologies Used
- PHP 8.4
- Laravel 13
- MySQL 8.0
- Composer
- Laravel Eloquent ORM
- REST API
- Postman / cURL

## Project Structure

```text
day-08/
│
├── database/
│   └── schema.sql
│
├── sql/
│   └── day08_practice_queries.sql
│
├── laravel-api/
│   ├── app/
│   │   ├── Models/
│   │   │   ├── Facility.php
│   │   │   ├── Inspection.php
│   │   │   └── Complaint.php
│   │   │
│   │   └── Http/Controllers/Api/
│   │       ├── FacilityController.php
│   │       ├── InspectionController.php
│   │       └── ComplaintController.php
│   │
│   ├── routes/
│   │   └── api.php
│   │
│   └── ...
│
└── README.md
```

## Database Implementation

Database: `pugarch_day8_db`

Six relational tables were created:

1. Users
2. Departments
3. Employees
4. Facilities
5. Inspections
6. Complaints

Foreign keys were used to establish relationships between the tables.

## SQL Concepts Practised

- CREATE DATABASE and CREATE TABLE
- Primary keys and foreign keys
- INSERT, UPDATE and DELETE
- SELECT, WHERE and ORDER BY
- GROUP BY and HAVING
- Aggregate functions: AVG, MAX and SUM
- INNER JOIN and LEFT JOIN
- Subqueries
- Index creation
- Transactions using COMMIT and ROLLBACK

## Laravel Implementation

Installed and configured Laravel 13 with MySQL connectivity.

Implemented three Eloquent models:

- Facility
- Inspection
- Complaint

Implemented three API controllers:

- FacilityController
- InspectionController
- ComplaintController

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/facilities | Get all facilities |
| POST | /api/facilities | Create facility |
| GET | /api/facilities/{id} | Get facility by ID |
| PUT/PATCH | /api/facilities/{id} | Update facility |
| DELETE | /api/facilities/{id} | Delete facility |
| GET | /api/inspections | Get all inspections |
| POST | /api/inspections | Create inspection |
| GET | /api/inspections/{id} | Get inspection by ID |
| PUT/PATCH | /api/inspections/{id} | Update inspection |
| DELETE | /api/inspections/{id} | Delete inspection |
| GET | /api/complaints | Get all complaints |
| POST | /api/complaints | Create complaint |
| GET | /api/complaints/{id} | Get complaint by ID |
| PUT/PATCH | /api/complaints/{id} | Update complaint |
| DELETE | /api/complaints/{id} | Delete complaint |

## API Testing

All CRUD operations were tested successfully using cURL.

Verified:
- Fetching all records
- Fetching individual records
- Creating new records
- Updating existing records
- Deleting records
- Eloquent relationships
- Request validation
- JSON responses

## How to Run the Laravel API

1. Configure MySQL credentials in the `.env` file.
2. Open CMD inside the `laravel-api` folder.
3. Run:

```bash
php artisan serve
```

4. Open:

```text
http://127.0.0.1:8000/api/test
```

## Learning Outcomes

- Understood relational database design and SQL operations.
- Learned Laravel project architecture.
- Implemented RESTful APIs using Laravel controllers.
- Worked with Eloquent ORM and model relationships.
- Implemented request validation and JSON responses.
- Tested CRUD operations using cURL.

## Status

Day 8 SQL and Laravel API development tasks completed successfully.