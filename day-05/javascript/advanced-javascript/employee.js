// Employee Module

export const company = "Pugarch Technology";

export function displayEmployee(name, department) {
    console.log("Employee Name:", name);
    console.log("Department:", department);
}

export function calculateSalary(salary, bonus) {
    return salary + bonus;
}