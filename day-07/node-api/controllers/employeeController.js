
const Employee = require("../models/employeeModel");

exports.getEmployees = (req, res) => {
  res.status(200).json(Employee.getAllEmployees());
};

exports.getEmployee = (req, res) => {
  const employee = Employee.getEmployeeById(req.params.id);

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.status(200).json(employee);
};

exports.createEmployee = (req, res) => {
  const { name, department, salary } = req.body;

  if (
    typeof name !== "string" || !name.trim() ||
    typeof department !== "string" || !department.trim() ||
    salary === undefined ||
    !Number.isFinite(Number(salary)) ||
    Number(salary) <= 0
  ) {
    return res.status(400).json({
      message: "Valid name, department and positive salary are required"
    });
  }

  const employee = Employee.addEmployee({
    name: name.trim(),
    department: department.trim(),
    salary: Number(salary)
  });

  res.status(201).json(employee);
};

exports.updateEmployee = (req, res) => {
  const employee = Employee.updateEmployee(
    req.params.id,
    req.body
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.status(200).json(employee);
};

exports.deleteEmployee = (req, res) => {
  const employee = Employee.deleteEmployee(req.params.id);

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.status(200).json({
    message: "Employee deleted successfully",
    employee
  });
};
