import {
    fetchUsers,
    fetchPosts
} from "./api.js";

import {
    renderUsers
} from "./render.js";

import {
    renderChart
} from "./chart.js";

const searchInput = document.getElementById("searchInput");
const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");
const usersContainer = document.getElementById("usersContainer");
const usersChart = document.getElementById("usersChart");

let usersData = [];

async function loadData() {
    try {
        loadingMessage.textContent = "Loading users...";
        errorMessage.textContent = "";

        const users = await fetchUsers();
        const posts = await fetchPosts();

        await new Promise(resolve => setTimeout(resolve, 1500));

        const postCounts = {};
        posts.forEach(post => {
            postCounts[post.userId] = (postCounts[post.userId] || 0) + 1;
        });

        usersData = users.map(user => ({
            ...user,
            postCount:
                postCounts[user.id] || 0

        }));

        renderUsers(
            usersContainer,
            usersData
        );

        renderChart(
            usersChart,
            usersData
        );

        loadingMessage.textContent = "";

    } catch (error) {
        loadingMessage.textContent = "";
        errorMessage.textContent = "Error: " + error.message;
        console.error(error);
    }
}

searchInput.addEventListener(
    "input",
    function () {

        const searchText =
            searchInput.value
                .toLowerCase()
                .trim();

        const filteredUsers = [
            ...usersData.filter(user =>
                user.name
                    .toLowerCase()
                    .includes(searchText)
            )
        ];

        renderUsers(
            usersContainer,
            filteredUsers
        );

        renderChart(
            usersChart,
            filteredUsers
        );
    }
);

loadData();