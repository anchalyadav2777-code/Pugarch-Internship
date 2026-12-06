
async function deletePost() {
    try {
        console.log("===== FETCH API - DELETE REQUEST =====");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete post");
        }

        console.log("\nPost Deleted Successfully!");
        console.log("Post ID: 1");
        console.log("HTTP Status:", response.status);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

deletePost();
