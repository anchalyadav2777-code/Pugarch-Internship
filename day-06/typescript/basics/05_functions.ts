
// Day 6 - Part 5: Functions in TypeScript

// 1. Function with parameter types
function greetEmployee(name: string): string {
    return "Welcome, " + name;
}

console.log(greetEmployee("Anchal"));


// 2. Function with multiple parameters
function calculateSalary(basicSalary: number, bonus: number): number {
    return basicSalary + bonus;
}

let totalSalary = calculateSalary(30000, 5000);

console.log("Total Salary:", totalSalary);


// 3. Optional parameter
function displayEmployee(name: string, department?: string): void {
    console.log("Employee Name:", name);

    if (department) {
        console.log("Department:", department);
    }
}

displayEmployee("Anchal", "Computer Science");


// 4. Arrow function
const calculateBonus = (salary: number): number => {
    return salary * 0.10;
};

console.log("Bonus:", calculateBonus(30000));

export {};
