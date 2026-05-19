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
document.getElementById("lifeForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData.entries());

    try {
        const res = await fetch("http://localhost:3000/api/life-inventory", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        alert("Saved successfully!");

    } catch (err) {
        alert("Error saving data");
    }
});
// Prevent retake
if (localStorage.getItem("iqTaken")) {
    document.body.innerHTML = "<h2>You have already taken this test.</h2>";
}

// Timer
let timeLeft = 60;
const timerEl = document.getElementById("timer");

const countdown = setInterval(() => {
    timeLeft--;
    if (timerEl) timerEl.textContent = "Time: " + timeLeft;

    if (timeLeft <= 0) {
        clearInterval(countdown);
        submitIQ();
    }
}, 1000);
// Run on page load
updateUI();
showUserInTopbar();
toggleLoginLink();