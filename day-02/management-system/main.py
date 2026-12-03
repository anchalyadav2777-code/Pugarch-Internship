
import json
from pathlib import Path

# JSON file for storing employee records
FILE_NAME = Path(__file__).with_name("employees.json")


# Load employees from JSON file
def load_employees():
    try:
        if FILE_NAME.exists():
            with open(FILE_NAME, "r") as file:
                data = json.load(file)

                if isinstance(data, list):
                    return data

                print("Invalid employee data format. Starting with an empty list.")

    except json.JSONDecodeError:
        print("Warning: JSON file is corrupted. Starting with an empty list.")
    except OSError as error:
        print("Error reading file:", error)

    return []


# Save employees to JSON file
def save_employees():
    try:
        with open(FILE_NAME, "w") as file:
            json.dump(employees, file, indent=4)

    except OSError as error:
        print("Error saving employee data:", error)


# Find employee by ID
def find_employee(employee_id):
    for employee in employees:
        if employee["id"] == employee_id:
            return employee

    return None


# Add employee
def add_employee():
    print("\n--- Add Employee ---")

    employee_id = input("Enter Employee ID: ").strip()

    if not employee_id:
        print("Employee ID cannot be empty.")
        return

    if find_employee(employee_id):
        print("Employee ID already exists.")
        return

    name = input("Enter Employee Name: ").strip()
    department = input("Enter Department: ").strip()

    if not name or not department:
        print("Name and department cannot be empty.")
        return

    try:
        salary = float(input("Enter Salary: "))

        if salary < 0:
            print("Salary cannot be negative.")
            return

    except ValueError:
        print("Please enter a valid salary.")
        return

    employee = {
        "id": employee_id,
        "name": name,
        "department": department,
        "salary": salary
    }

    employees.append(employee)
    save_employees()

    print("Employee added successfully!")


# Display all employees
def display_employees(records=None):
    print("\n--- Employee List ---")

    if records is None:
        records = employees

    if not records:
        print("No employees found.")
        return

    for employee in records:
        print(
            f"ID: {employee['id']} | "
            f"Name: {employee['name']} | "
            f"Department: {employee['department']} | "
            f"Salary: Rs. {employee['salary']:.2f}"
        )


# Update employee
def update_employee():
    print("\n--- Update Employee ---")

    employee_id = input("Enter Employee ID: ").strip()
    employee = find_employee(employee_id)

    if employee is None:
        print("Employee not found.")
        return

    print("Leave a field blank to keep its current value.")

    name = input("Enter new name: ").strip()
    department = input("Enter new department: ").strip()
    salary_input = input("Enter new salary: ").strip()

    if name:
        employee["name"] = name

    if department:
        employee["department"] = department

    if salary_input:
        try:
            new_salary = float(salary_input)

            if new_salary < 0:
                print("Salary cannot be negative.")
                return

            employee["salary"] = new_salary

        except ValueError:
            print("Invalid salary. Update cancelled.")
            return

    save_employees()
    print("Employee updated successfully!")


# Delete employee
def delete_employee():
    print("\n--- Delete Employee ---")

    employee_id = input("Enter Employee ID: ").strip()
    employee = find_employee(employee_id)

    if employee is None:
        print("Employee not found.")
        return

    employees.remove(employee)
    save_employees()

    print("Employee deleted successfully!")


# Search employee
def search_employee():
    print("\n--- Search Employee ---")

    keyword = input("Enter employee ID or name: ").strip().lower()

    results = [
        employee for employee in employees
        if keyword in employee["id"].lower()
        or keyword in employee["name"].lower()
    ]

    display_employees(results)


# Filter employees by department
def filter_employees():
    print("\n--- Filter Employees ---")

    department = input("Enter department: ").strip().lower()

    results = [
        employee for employee in employees
        if employee["department"].lower() == department
    ]

    display_employees(results)


# Sort employees
def sort_employees():
    print("\n--- Sort Employees ---")
    print("1. Sort by Name")
    print("2. Sort by Salary (Low to High)")
    print("3. Sort by Salary (High to Low)")

    choice = input("Enter your choice: ").strip()

    if choice == "1":
        sorted_records = sorted(
            employees, key=lambda employee: employee["name"].lower()
        )

    elif choice == "2":
        sorted_records = sorted(
            employees, key=lambda employee: employee["salary"]
        )

    elif choice == "3":
        sorted_records = sorted(
            employees,
            key=lambda employee: employee["salary"],
            reverse=True
        )

    else:
        print("Invalid choice.")
        return

    display_employees(sorted_records)


# Employee statistics
def employee_statistics():
    print("\n--- Employee Statistics ---")

    if not employees:
        print("No employee data available.")
        return

    salaries = [employee["salary"] for employee in employees]

    print("Total Employees:", len(employees))
    print("Average Salary: Rs.", round(sum(salaries) / len(salaries), 2))
    print("Highest Salary: Rs.", max(salaries))
    print("Lowest Salary: Rs.", min(salaries))

    print("\nDepartment-wise Employee Count:")

    departments = {}

    for employee in employees:
        department = employee["department"]
        departments[department] = departments.get(department, 0) + 1

    for department, count in departments.items():
        print(department, ":", count)


# Main menu
def main():
    while True:
        print("\n================================")
        print("   EMPLOYEE MANAGEMENT SYSTEM")
        print("================================")
        print("1. Add Employee")
        print("2. Display All Employees")
        print("3. Update Employee")
        print("4. Delete Employee")
        print("5. Search Employee")
        print("6. Filter Employees")
        print("7. Sort Employees")
        print("8. Employee Statistics")
        print("9. Exit")
        print("================================")

        choice = input("Enter your choice (1-9): ").strip()

        if choice == "1":
            add_employee()

        elif choice == "2":
            display_employees()

        elif choice == "3":
            update_employee()

        elif choice == "4":
            delete_employee()

        elif choice == "5":
            search_employee()

        elif choice == "6":
            filter_employees()

        elif choice == "7":
            sort_employees()

        elif choice == "8":
            employee_statistics()

        elif choice == "9":
            print("Thank you for using Employee Management System!")
            break

        else:
            print("Invalid choice. Please select 1 to 9.")


# Load existing records when the program starts
employees = load_employees()

# Start the application
if __name__ == "__main__":
    main()
