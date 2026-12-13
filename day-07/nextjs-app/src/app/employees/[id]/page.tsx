
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

export default function EditEmployeePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await fetch(
          `http://localhost:5001/api/employees/${id}`
        );

        if (!response.ok) throw new Error("Employee not found");

        const data: Employee = await response.json();

        setEmployee(data);
        setName(data.name);
        setDepartment(data.department);
        setSalary(String(data.salary));
      } catch {
        setError("Unable to load employee details.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        `http://localhost:5001/api/employees/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            department,
            salary: Number(salary),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      alert("Employee updated successfully!");
      router.push("/employees");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    }
  };

  if (loading) return <p className="p-8">Loading employee...</p>;

  if (!employee) {
    return <p className="p-8 text-red-600">{error || "Employee not found."}</p>;
  }

  return (
    <main className="min-h-screen bg-white p-8 text-gray-900">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-3xl font-bold">Edit Employee</h1>

        <form onSubmit={handleUpdate} className="space-y-5 rounded-lg border p-6">
          <div>
            <label className="mb-2 block font-medium">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Department</label>
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
              className="w-full rounded border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Salary</label>
            <input
              type="number"
              min="1"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              required
              className="w-full rounded border p-3"
            />
          </div>

          {error && <p className="text-red-600">{error}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
            >
              Update Employee
            </button>

            <button
              type="button"
              onClick={() => router.push("/employees")}
              className="rounded border px-5 py-3"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
