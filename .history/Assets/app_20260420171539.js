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
let countdown;

const startBtn = document.getElementById("startBtn");
const form = document.getElementById("iqForm");
const timerEl = document.getElementById("timer");

startBtn?.addEventListener("click", () => {

    // Hide start button
    startBtn.style.display = "none";

    // Show quiz + timer
    form.style.display = "block";
    timerEl.style.display = "block";

    startTimer();
});
const answers = {
    q1: "c", // 32
    q2: "c", // carrot
    q3: "a", // yes
    q4: "a", // 40
    q5: "b", // (arbitrary)
    q6: "a"  // apple
};

document.getElementById("iqForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    submitIQ();
});

function submitIQ() {

    clearInterval(countdown);

    const form = new FormData(document.getElementById("iqForm"));
    let score = 0;

    for (let key in answers) {
        if (form.get(key) === answers[key]) {
            score++;
        }
    }

    // Map score → IQ band
    let iq;
    if (score <= 1) iq = 80;
    else if (score === 2) iq = 90;
    else if (score === 3) iq = 100;
    else if (score === 4) iq = 110;
    else if (score === 5) iq = 120;
    else iq = 130;

    document.getElementById("result").innerText =
        `You got ${score}/6 correct. Estimated IQ: ${iq}`;

    localStorage.setItem("iqTaken", "true");

    sendIQ(score, iq);
}
async function sendIQ(score, iq) {

    const user = localStorage.getItem("user");

    try {
        await fetch("http://localhost:3000/api/iq", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                user,
                score,
                iq
            })
        });
    } catch (err) {
        console.log("Error saving IQ");
    }
}
if (localStorage.getItem("iqTaken")) {
    document.body.innerHTML = "<h2>You have already taken this test.</h2>";
}
// Run on page load
updateUI();
showUserInTopbar();
toggleLoginLink();