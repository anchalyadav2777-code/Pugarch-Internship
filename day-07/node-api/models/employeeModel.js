
let employees = [
  {
    id: 101,
    name: "Anchal Yadav",
    department: "IT",
    salary: 30000
  },
  {
    id: 102,
    name: "Ayush Shrivas",
    department: "HR",
    salary: 35000
  },
  {
    id: 103,
    name: "Rahul Sharma",
    department: "Finance",
    salary: 40000
  },
  {
    id: 104,
    name: "Priya Patil",
    department: "IT",
    salary: 32000
  }
];

function getAllEmployees() {
  return employees;
}

function getEmployeeById(id) {
  return employees.find(emp => emp.id === Number(id));
}

function addEmployee(employee) {
  const newEmployee = {
    id: employees.length
      ? Math.max(...employees.map(emp => emp.id)) + 1
      : 101,
    ...employee
  };

  employees.push(newEmployee);
  return newEmployee;
}

function updateEmployee(id, data) {
  const index = employees.findIndex(
    emp => emp.id === Number(id)
  );

  if (index === -1) return null;

  employees[index] = {
    ...employees[index],
    ...data
  };

  return employees[index];
}

function deleteEmployee(id) {
  const index = employees.findIndex(
    emp => emp.id === Number(id)
  );

  if (index === -1) return null;

  return employees.splice(index, 1)[0];
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee
};
