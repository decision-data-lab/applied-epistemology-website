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

    // ====================
    // PERSONALITY TEST SUBMISSION LOGIC
    // ====================
    document.getElementById("personalityForm")?.addEventListener("submit", function (e) {
        e.preventDefault();

        // Collect scores for each Big Five trait
        const scores = {
            openness: 0,
            conscientiousness: 0,
            extraversion: 0,
            agreeableness: 0,
            neuroticism: 0
        };

        scores.openness = parseInt(document.querySelector('input[name="openness"]:checked')?.value || 0);
        scores.conscientiousness = parseInt(document.querySelector('input[name="conscientiousness"]:checked')?.value || 0);
        scores.extraversion = parseInt(document.querySelector('input[name="extraversion"]:checked')?.value || 0);
        scores.agreeableness = parseInt(document.querySelector('input[name="agreeableness"]:checked')?.value || 0);
        scores.neuroticism = parseInt(document.querySelector('input[name="neuroticism"]:checked')?.value || 0);

        // Get total score
        const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

        // Display results on frontend
        const resultEl = document.getElementById("result");
        resultEl.innerHTML = `
            <h3>Your Personality Scores:</h3>
            <ul>
                <li>Openness: ${scores.openness}</li>
                <li>Conscientiousness: ${scores.conscientiousness}</li>
                <li>Extraversion: ${scores.extraversion}</li>
                <li>Agreeableness: ${scores.agreeableness}</li>
                <li>Neuroticism: ${scores.neuroticism}</li>
            </ul>
            <h3>Total Score: ${totalScore}</h3>
        `;

        // Send to backend (assuming an API endpoint /submitPersonality)
        fetch('/submitPersonality', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                scores: scores,
                totalScore: totalScore,
            })
        }).then(response => response.json())
          .then(data => {
              console.log('Personality data saved:', data);
          })
          .catch(error => {
              console.error('Error saving personality data:', error);
          });
    });

    // Other existing logic for Life Inventory, Puzzles, etc.
;

document.addEventListener('DOMContentLoaded', function() {
    const frenchPuzzleBtn = document.getElementById('frenchPuzzleBtn');
    const puzzleContent = document.getElementById('puzzleContent');
    const answerSection = document.getElementById('answerSection');
    const submitAnswerBtn = document.getElementById('submitAnswerBtn');
    const answerFeedback = document.getElementById('answerFeedback');
    const userAnswerResult = document.getElementById('userAnswerResult');
    const userExplanationResult = document.getElementById('userExplanationResult');
    const puzzleList = document.getElementById('puzzleList');
    const infoBtns = document.querySelectorAll('.infoBtn');

    // Show the puzzle content when French Puzzle is clicked
    frenchPuzzleBtn.addEventListener('click', function() {
        puzzleList.style.display = 'none';
        puzzleContent.style.display = 'block';
    });

    // Handle information buttons to display additional context
    infoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const info = btn.getAttribute('data-info');
            alert(getInfo(info));
        });
    });

    // Handle answer submission
    submitAnswerBtn.addEventListener('click', function() {
        const userAnswer = document.getElementById('userAnswer').value;
        const explanation = document.getElementById('explanation').value;

        // Display feedback
        userAnswerResult.textContent = userAnswer;
        userExplanationResult.textContent = explanation;

        answerSection.style.display = 'none';
        answerFeedback.style.display = 'block';

        // Save answer to backend (you can add backend logic here)
        fetch('/submitPuzzleAnswer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                puzzle: 'French Puzzle',
                answer: userAnswer,
                explanation: explanation
            })
        }).then(response => response.json())
          .then(data => {
              console.log('Puzzle answer saved:', data);
          })
          .catch(error => {
              console.error('Error saving puzzle answer:', error);
          });
    });

    // Function to get additional puzzle information
    function getInfo(info) {
        const facts = {
            fact1: 'Pierre is a common name in France.',
            fact2: 'Paris has a population of approximately 2 million people.',
            fact3: 'The average number of people with the same name can be estimated.'
        };

        return facts[info] || 'No information available.';
    }
});
// Run on page load
updateUI();
showUserInTopbar();
toggleLoginLink();