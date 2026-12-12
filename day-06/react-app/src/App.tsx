
import { useState } from "react";
import "./App.css";
import EmployeeDetails from "./components/EmployeeDetails";
import { useEmployees } from "./hooks/useEmployees";
import type { Employee } from "./hooks/useEmployees";

function App() {
  const {
    employees,
    loading,
    error,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  } = useEmployees();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    department: "IT",
    salary: "",
  });

  // Add or Update Employee
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const salary = Number(formData.salary);

    if (
      !formData.name.trim() ||
      !Number.isFinite(salary) ||
      salary <= 0
    ) {
      alert("Please enter a valid name and salary.");
      return;
    }

    const employeeData = {
      name: formData.name.trim(),
      department: formData.department,
      salary,
    };

    if (editingId !== null) {
      updateEmployee(editingId, employeeData);
      alert("Employee updated successfully!");
    } else {
      addEmployee(employeeData);
      alert("Employee added successfully!");
    }

    resetForm();
  };

  // Edit Employee
  const handleEdit = (employee: Employee) => {
    setFormData({
      name: employee.name,
      department: employee.department,
      salary: String(employee.salary),
    });

    setEditingId(employee.id);
    setShowForm(true);
  };

  // Delete Employee
  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      deleteEmployee(id);

      if (selectedEmployee?.id === id) {
        setSelectedEmployee(null);
      }
    }
  };

  // Reset Form
  const resetForm = () => {
    setFormData({
      name: "",
      department: "IT",
      salary: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Search, Filter and Sort
  const filteredEmployees = employees
    .filter((emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((emp) =>
      department === "All" || emp.department === department
    )
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "salary-low") {
        return a.salary - b.salary;
      }

      if (sortBy === "salary-high") {
        return b.salary - a.salary;
      }

      return a.id - b.id;
    });

  // Dashboard Statistics
  const averageSalary = employees.length
    ? employees.reduce((total, emp) => total + emp.salary, 0) /
      employees.length
    : 0;

  const departments = new Set(
    employees.map((emp) => emp.department)
  ).size;

  return (
    <div className="dashboard">

      {loading && <p>Loading employees...</p>}

      {error && <p className="error-message">{error}</p>}
      <header>
        <h1>Employee Management Dashboard</h1>
        <p>Manage your employees in one place.</p>
      </header>

      {/* Dashboard Statistics */}
      <section className="stats">

        <div className="stat-card">
          <h3>Total Employees</h3>
          <h2>{employees.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Average Salary</h3>
          <h2>₹{averageSalary.toLocaleString("en-IN")}</h2>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <h2>{departments}</h2>
        </div>

      </section>

      {/* Employee Section */}
      <section className="employee-section">

        <div className="section-header">
          <h2>Employee List</h2>

          <button
            className="add-btn"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            + Add Employee
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <form className="employee-form" onSubmit={handleSubmit}>

            <h3>
              {editingId !== null
                ? "Edit Employee"
                : "Add New Employee"}
            </h3>

            <input
              type="text"
              placeholder="Employee Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              required
            />

            <select
              value={formData.department}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  department: e.target.value,
                })
              }
            >
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>

            <input
              type="number"
              placeholder="Salary"
              min="1"
              step="0.01"
              value={formData.salary}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  salary: e.target.value,
                })
              }
              required
            />

            <button type="submit" className="add-btn">
              {editingId !== null
                ? "Update Employee"
                : "Save Employee"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>

          </form>
        )}

        {/* Search, Filter and Sort */}
        <div className="controls">

          <input
            type="text"
            placeholder="Search employee by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="All">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="name">Sort by Name</option>
            <option value="salary-low">Salary: Low to High</option>
            <option value="salary-high">Salary: High to Low</option>
          </select>

        </div>

        <p className="result-count">
          Showing {filteredEmployees.length} employees
        </p>

        {/* Employee Table */}
        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (

                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.department}</td>

                  <td>
                    ₹{employee.salary.toLocaleString("en-IN")}
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => setSelectedEmployee(employee)}
                    >
                      View
                    </button>

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>

              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={5}>No employees found.</td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        {/* Employee Details */}
        {selectedEmployee && (
          <EmployeeDetails
            employee={selectedEmployee}
            onClose={() => setSelectedEmployee(null)}
          />
        )}

      </section>

    </div>
  );
}

export default App;
