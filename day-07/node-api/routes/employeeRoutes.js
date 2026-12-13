const express = require("express");
const router = express.Router();

const employeeController = require("../controllers/employeeController");

// GET - Fetch all employees
router.get("/", employeeController.getEmployees);

// GET - Fetch employee by ID
router.get("/:id", employeeController.getEmployee);

// POST - Add a new employee
router.post("/", employeeController.createEmployee);

// PUT - Update an employee
router.put("/:id", employeeController.updateEmployee);

// DELETE - Delete an employee
router.delete("/:id", employeeController.deleteEmployee);

module.exports = router;