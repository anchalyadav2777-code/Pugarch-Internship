console.log("===== FETCH API - GET REQUEST =====");

async function getUsers() {
    try {
        console.log("Fetching users...");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Check HTTP response status
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert response into JSON
        const users = await response.json();

        console.log("\nTotal Users:", users.length);

        console.log("\nUser Details:");

        users.forEach(user => {
            console.log("--------------------");
            console.log("ID:", user.id);
            console.log("Name:", user.name);
            console.log("Email:", user.email);
            console.log("City:", user.address.city);
        });

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getUsers();