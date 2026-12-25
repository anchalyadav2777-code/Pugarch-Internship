
USE pugarch_day8_db;

-- 1. SELECT: Display all employees
SELECT * FROM employees;

-- 2. WHERE: Employees earning more than 40000
SELECT * FROM employees WHERE salary > 40000;

-- 3. ORDER BY: Highest salary first
SELECT * FROM employees ORDER BY salary DESC;

-- 4. SELECT specific columns
SELECT name, salary FROM employees;

-- 5. GROUP BY: Employees per department
SELECT department_id, COUNT(*) AS total_employees
FROM employees GROUP BY department_id;

-- 6. AVG: Average salary
SELECT AVG(salary) AS average_salary FROM employees;

-- 7. MAX: Highest-paid employee
SELECT * FROM employees
WHERE salary = (SELECT MAX(salary) FROM employees);

-- 8. SUM: Total salary by department
SELECT department_id, SUM(salary) AS total_salary
FROM employees GROUP BY department_id;

-- 9. HAVING: Departments with more than one employee
SELECT department_id, COUNT(*) AS total_employees
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 1;

-- 10. INNER JOIN: Employees with department names
SELECT e.name, e.salary, d.department_name
FROM employees e
INNER JOIN departments d ON e.department_id = d.id;

-- 11. JOIN: Inspection history
SELECT i.id, f.facility_name, u.name AS inspector_name,
       i.inspection_date, i.cleanliness, i.odor, i.remarks
FROM inspections i
INNER JOIN facilities f ON i.facility_id = f.id
LEFT JOIN users u ON i.inspector_id = u.id;

-- 12. JOIN: Complaints with facility and user details
SELECT c.id, c.title, f.facility_name, u.name AS reported_by,
       c.priority, c.status
FROM complaints c
INNER JOIN facilities f ON c.facility_id = f.id
LEFT JOIN users u ON c.user_id = u.id;

-- 13. LEFT JOIN: Department employee counts
SELECT d.department_name, COUNT(e.id) AS total_employees
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
GROUP BY d.id, d.department_name;

-- 14. Subquery: Employees above average salary
SELECT name, salary FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- 15. Subquery: Facilities below average cleanliness
SELECT facility_name, cleanliness FROM facilities
WHERE cleanliness < (SELECT AVG(cleanliness) FROM facilities);

-- 16. Index
CREATE INDEX idx_employee_salary ON employees(salary);

-- 17. Transaction: Rollback example
START TRANSACTION;
UPDATE complaints SET status = 'Resolved' WHERE id = 1;
ROLLBACK;

-- 18. Transaction: Commit example
START TRANSACTION;
UPDATE complaints SET status = 'In Progress' WHERE id = 4;
COMMIT;
