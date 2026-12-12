
// Day 6 - Part 8: Type Narrowing and Type Guards

// 1. Using typeof Type Guard

function displayEmployeeId(id: number | string): void {

    if (typeof id === "string") {
        console.log("Employee ID is String:", id.toUpperCase());
    } else {
        console.log("Employee ID is Number:", id);
    }
}

displayEmployeeId(101);
displayEmployeeId("emp102");


// 2. Using instanceof Type Guard

class Developer {
    writeCode(): void {
        console.log("Developer is writing code.");
    }
}

class Manager {
    manageTeam(): void {
        console.log("Manager is managing the team.");
    }
}

function checkEmployeeRole(employee: Developer | Manager): void {

    if (employee instanceof Developer) {
        employee.writeCode();
    } else {
        employee.manageTeam();
    }
}

checkEmployeeRole(new Developer());
checkEmployeeRole(new Manager());


// 3. Using Array.isArray()

function displayData(data: string | string[]): void {

    if (Array.isArray(data)) {
        console.log("Employee List:", data.join(", "));
    } else {
        console.log("Single Employee:", data);
    }
}

displayData("Anchal");
displayData(["Anchal", "Ayush", "Rahul"]);

export {};
