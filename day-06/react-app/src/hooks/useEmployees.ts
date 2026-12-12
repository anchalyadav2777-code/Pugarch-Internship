
import { useEffect, useState } from "react";

export interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

const API_URL = "http://localhost:5000/employees";

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch employees when component loads
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch employees.");
        }

        const data: Employee[] = await response.json();
        setEmployees(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // Add Employee
  const addEmployee = async (
    employee: Omit<Employee, "id">
  ) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(employee),
    });

    if (!response.ok) {
      throw new Error("Failed to add employee.");
    }

    const newEmployee: Employee = await response.json();

    setEmployees((prev) => [...prev, newEmployee]);
  };

  // Update Employee
  const updateEmployee = async (
    id: number,
    updatedData: Omit<Employee, "id">
  ) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, ...updatedData }),
    });

    if (!response.ok) {
      throw new Error("Failed to update employee.");
    }

    const updatedEmployee: Employee = await response.json();

    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? updatedEmployee : emp
      )
    );
  };

  // Delete Employee
  const deleteEmployee = async (id: number) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete employee.");
    }

    setEmployees((prev) =>
      prev.filter((emp) => emp.id !== id)
    );
  };

  return {
    employees,
    loading,
    error,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  };
}
