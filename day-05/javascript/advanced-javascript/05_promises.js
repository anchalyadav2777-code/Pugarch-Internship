console.log("===== JAVASCRIPT PROMISES =====");

// 1. Promise - Success
const employeePromise = new Promise((resolve, reject) => {
    let employeeFound = true;

    setTimeout(() => {
        if (employeeFound) {
            resolve("Employee data fetched successfully!");
        } else {
            reject("Employee not found!");
        }
    }, 2000);
});

employeePromise
    .then(result => {
        console.log("Success:", result);
    })
    .catch(error => {
        console.log("Error:", error);
    })
    .finally(() => {
        console.log("Promise operation completed.");
    });

// 2. Promise - Rejection
const salaryPromise = new Promise((resolve, reject) => {
    let salaryAvailable = false;

    if (salaryAvailable) {
        resolve("Salary information available.");
    } else {
        reject("Salary information not available.");
    }
});

salaryPromise
    .then(result => console.log(result))
    .catch(error => console.log("Error:", error));

console.log("Fetching employee information...");

console.log("===== PROGRAM COMPLETED =====");