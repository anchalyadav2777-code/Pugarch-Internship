
async function fetchMultipleAPIs() {
    try {
        console.log("===== PROMISE.ALL API PRACTICE =====");
        console.log("Fetching multiple API resources...\n");

        const [usersResponse, postsResponse, commentsResponse] =
            await Promise.all([
                fetch("https://jsonplaceholder.typicode.com/users"),
                fetch("https://jsonplaceholder.typicode.com/posts"),
                fetch("https://jsonplaceholder.typicode.com/comments")
            ]);

        if (!usersResponse.ok || !postsResponse.ok || !commentsResponse.ok) {
            throw new Error("One or more API requests failed");
        }

        const [users, posts, comments] = await Promise.all([
            usersResponse.json(),
            postsResponse.json(),
            commentsResponse.json()
        ]);

        console.log("Total Users:", users.length);
        console.log("Total Posts:", posts.length);
        console.log("Total Comments:", comments.length);

        console.log("\nFirst User:", users[0].name);
        console.log("First Post:", posts[0].title);
        console.log("First Comment:", comments[0].name);

        console.log("\n===== ALL API REQUESTS COMPLETED =====");

    } catch (error) {
        console.log("Error:", error.message);
    }
}

fetchMultipleAPIs();
