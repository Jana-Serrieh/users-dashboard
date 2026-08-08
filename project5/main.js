const searchInput = document.getElementById('searchInput');
const loadingMessage = document.getElementById('loadingMessage');
const usersContainer = document.getElementById('usersContainer');
const errorMessage = document.getElementById('errorMessage');

async function getUsers() {
    try {
        loadingMessage.style.display = 'block';
        errorMessage.style.display = 'none';
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        loadingMessage.style.display = 'none';
        return data;
    } catch (error) {
        console.error('Error fetching users:', error);
        loadingMessage.style.display = 'none';
        errorMessage.style.display = 'block';
        throw error;
    }
}
getUsers();

async function startApp() {
    const users = await getUsers();
    users.forEach(user => {
        const { name, email, company } = user;
        usersContainer.innerHTML += `
            <div class="user-card">
                <h3>${name}</h3>
                <p>Email: ${email}</p>
                <p>Company: ${company.name}</p>
            </div>
        `;
    });
}
startApp();