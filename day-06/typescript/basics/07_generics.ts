
// Day 6 - Part 7: Generics in TypeScript

// 1. Generic Function
function displayData<T>(data: T): T {
    return data;
}

console.log("String Data:", displayData<string>("Anchal"));

console.log("Number Data:", displayData<number>(101));

console.log("Boolean Data:", displayData<boolean>(true));


// 2. Generic Array Function
function displayArray<T>(items: T[]): void {
    items.forEach((item) => {
        console.log(item);
    });
}

console.log("\nEmployee Names:");

displayArray<string>(["Anchal", "Ayush", "Rahul"]);

console.log("\nEmployee IDs:");

displayArray<number>([101, 102, 103]);


// 3. Generic Interface
interface ApiResponse<T> {
    status: number;
    data: T;
}

const employeeResponse: ApiResponse<string[]> = {
    status: 200,
    data: ["Anchal", "Ayush", "Rahul"]
};

console.log("\nAPI Response:");
console.log(employeeResponse);

export {};
