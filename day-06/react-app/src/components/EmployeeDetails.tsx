
interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

interface EmployeeDetailsProps {
  employee: Employee;
  onClose: () => void;
}

function EmployeeDetails({ employee, onClose }: EmployeeDetailsProps) {
  return (
    <div className="details-overlay">
      <div className="details-card">
        <h2>Employee Details</h2>

        <p><strong>Employee ID:</strong> {employee.id}</p>
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Department:</strong> {employee.department}</p>
        <p>
          <strong>Salary:</strong>{" "}
          ₹{employee.salary.toLocaleString("en-IN")}
        </p>

        <button className="cancel-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default EmployeeDetails;
