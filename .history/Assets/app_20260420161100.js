function login() {
    const username = document.getElementById("username").value;

    if (!username) {
        alert("Enter a name");
        return;
    }

    localStorage.setItem("user", username);
    updateUI();
}

function logout() {
    localStorage.removeItem("user");
    updateUI();
}

function updateUI() {
    const user = localStorage.getItem("user");
    const status = document.getElementById("status");

    if (!status) return;

    if (user) {
        status.textContent = "Logged in as: " + user;
    } else {
        status.textContent = "Not logged in";
    }
}
function requireLogin() {
    const user = localStorage.getItem("user");

    if (!user) {
        window.location.href = "login.html";
    }
}
function showUserInTopbar() {
    const user = localStorage.getItem("user");
    const topbar = document.querySelector(".topbar");

    if (user && topbar) {
        topbar.textContent = "Welcome, " + user;
    }
}
function toggleLoginLink() {
    const user = localStorage.getItem("user");
    const loginLink = document.getElementById("login-link");

    if (!loginLink) return;

    if (user) {
        loginLink.style.display = "none";
    } else {
        loginLink.style.display = "block";
    }
}
// Run on page load
updateUI();
showUserInTopbar();
toggleLoginLink();