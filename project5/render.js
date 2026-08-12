export function renderUsers(usersContainer, users) {
    usersContainer.innerHTML = "";
    if (users.length === 0) {
        usersContainer.innerHTML =
            "<p>No users found.</p>";
        return;
    }

    users.forEach(user => {
        const {
            name,
            email,
            company
        } = user;

        const userCard = document.createElement("div");

        userCard.classList.add("user-card");

        userCard.innerHTML = `
            <h3>${name}</h3>
            <p> Email: ${email}</p>
            <p> Company: ${company.name}</p>
            <p> Posts: ${user.postCount}</p>
        `;
        usersContainer.appendChild(userCard);

    });
}


