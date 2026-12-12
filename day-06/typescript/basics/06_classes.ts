
// Day 6 - Part 6: Classes and Objects

class Employee {

    // Properties
    id: number;
    name: string;
    salary: number;

    // Constructor
    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    // Method
    displayDetails(): void {
        console.log("Employee ID:", this.id);
        console.log("Employee Name:", this.name);
        console.log("Employee Salary:", this.salary);
    }

    // Method to increase salary
    increaseSalary(amount: number): void {
        this.salary += amount;
        console.log("Updated Salary:", this.salary);
    }
}

// Create object
const employee1 = new Employee(101, "Anchal", 30000);

// Call methods
employee1.displayDetails();

employee1.increaseSalary(5000);

export {};
