
async function createPost() {
    try {
        console.log("===== FETCH API - POST REQUEST =====");

        const newPost = {
            title: "My Internship Experience",
            body: "I am learning JavaScript and API integration at Pugarch Technology.",
            userId: 1
        };

        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        });

        if (!response.ok) {
            throw new Error("Failed to create post");
        }

        const result = await response.json();

        console.log("\nPost Created Successfully!");
        console.log("Post ID:", result.id);
        console.log("Title:", result.title);
        console.log("Body:", result.body);
        console.log("User ID:", result.userId);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

createPost();
