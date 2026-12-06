
async function fetchInvalidPost() {
    try {
        console.log("===== FETCH API - ERROR HANDLING =====");
        console.log("Fetching post...");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/9999"
        );

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status} - ${response.statusText}`
            );
        }

        const post = await response.json();

        console.log("Post ID:", post.id);
        console.log("Title:", post.title);

    } catch (error) {
        console.log("\nError Caught Successfully!");
        console.log("Error Message:", error.message);
    }
}

fetchInvalidPost();
