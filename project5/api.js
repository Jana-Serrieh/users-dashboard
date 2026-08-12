const users_url = "https://jsonplaceholder.typicode.com/users";
const posts_url = "https://jsonplaceholder.typicode.com/posts";

export async function fetchUsers() {
    const response = await fetch(users_url);
    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }
    return await response.json();
}

export async function fetchPosts() {
    const response = await fetch(posts_url);
    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }
    return await response.json();
}

