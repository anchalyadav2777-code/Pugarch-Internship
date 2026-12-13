
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      const response = await fetch(
        "http://localhost:5001/api/employees"
      );

      if (!response.ok) throw new Error("Failed to fetch employees");

      const data = await response.json();
      setEmployees(data);
      setError("");
    } catch {
      setError("Unable to load employees. Check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteEmployee = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:5001/api/employees/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete employee");
      }

      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );

      alert("Employee deleted successfully!");
    } catch {
      alert("Unable to delete employee.");
    }
  };

  if (loading) return <p className="p-8">Loading employees...</p>;

  if (error) return <p className="p-8 text-red-600">{error}</p>;

  return (
    <main className="min-h-screen bg-white p-8 text-gray-900">
      <div className="mx-auto max-w-6xl">

        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Employee Management System
          </h1>

          <Link
            href="/employees/create"
            className="rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            + Add Employee
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Department</th>
                <th className="p-4">Salary</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id} className="border-t">
                  <td className="p-4">{employee.id}</td>
                  <td className="p-4">{employee.name}</td>
                  <td className="p-4">{employee.department}</td>
                  <td className="p-4">
                    ₹{employee.salary.toLocaleString("en-IN")}
                  </td>
                  <td className="space-x-3 p-4">
                    <Link
                      href={`/employees/${employee.id}`}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteEmployee(employee.id)}
                      className="font-medium text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {employees.length === 0 && (
            <p className="p-4">No employees found.</p>
          )}
        </div>
      </div>
    </main>
  );
}
