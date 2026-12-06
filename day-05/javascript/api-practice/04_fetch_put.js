
async function updatePost() {
    try {
        console.log("===== FETCH API - PUT REQUEST =====");

        const updatedPost = {
            id: 1,
            title: "Updated Internship Experience",
            body: "I am learning JavaScript, Fetch API and backend development at Pugarch Technology.",
            userId: 1
        };

        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedPost)
        });

        if (!response.ok) {
            throw new Error("Failed to update post");
        }

        const result = await response.json();

        console.log("\nPost Updated Successfully!");
        console.log("Post ID:", result.id);
        console.log("Title:", result.title);
        console.log("Body:", result.body);
        console.log("User ID:", result.userId);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

updatePost();
