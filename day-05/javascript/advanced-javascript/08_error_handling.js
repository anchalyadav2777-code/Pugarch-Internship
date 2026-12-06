console.log("===== JAVASCRIPT ERROR HANDLING =====");

// 1. Basic try-catch
try {
    let result = 10 / 0;
    console.log("Result:", result);

    let employee = undefined;
    console.log(employee.name);

} catch (error) {
    console.log("Error:", error.message);
}

// 2. Using throw
function checkSalary(salary) {
    if (salary <= 0) {
        throw new Error("Salary must be greater than zero!");
    }

    return "Valid Salary: " + salary;
}

try {
    console.log(checkSalary(30000));
    console.log(checkSalary(-5000));

} catch (error) {
    console.log("Validation Error:", error.message);

} finally {
    console.log("Salary validation completed.");
}

// 3. Handling invalid input
function checkAge(age) {
    if (age < 18) {
        throw new Error("Employee must be at least 18 years old.");
    }

    return "Age is valid.";
}

try {
    console.log(checkAge(22));

} catch (error) {
    console.log("Age Error:", error.message);
}

console.log("===== PROGRAM COMPLETED =====");