"use strict";
// Day 6 - Part 6: Classes and Objects
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    // Constructor
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    // Method
    displayDetails() {
        console.log("Employee ID:", this.id);
        console.log("Employee Name:", this.name);
        console.log("Employee Salary:", this.salary);
    }
    // Method to increase salary
    increaseSalary(amount) {
        this.salary += amount;
        console.log("Updated Salary:", this.salary);
    }
}
// Create object
const employee1 = new Employee(101, "Anchal", 30000);
// Call methods
employee1.displayDetails();
employee1.increaseSalary(5000);
