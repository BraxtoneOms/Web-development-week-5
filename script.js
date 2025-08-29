

// Variable declarations
let userName = "";
let userAge = 0;

// Selecting DOM elements
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const submitBtn = document.getElementById("submitBtn");
const greeting = document.getElementById("greeting");
const ageMessage = document.getElementById("ageMessage");

// Event listener for form submission
submitBtn.addEventListener("click", () => {
  userName = nameInput.value;
  userAge = Number(ageInput.value);

  // Conditional logic
  if (userName === "" || isNaN(userAge) || userAge <= 0) {
    greeting.textContent = "Please enter valid details!!";
    ageMessage.textContent = "";
    return;
  }

  greeting.textContent = `Hello, ${userName}! `;
  ageMessage.textContent =
    userAge >= 18
      ? "You're an adult. Welcome to the world of responsibilities!"
      : "You're still a minor. Enjoy your learning journey!";
});


// Part 2: Functions


// Function to toggle visibility of a fun fact
const toggleBtn = document.getElementById("toggleBtn");
const funFact = document.getElementById("funFact");

function toggleFunFact() {
  funFact.style.display = funFact.style.display === "none" ? "block" : "none";
}

toggleBtn.addEventListener("click", toggleFunFact);

// Another reusable function: Format strings
function formatFeature(feature) {
  return ` ${feature}`;
}


// Part 3: Loops


const featureList = document.getElementById("featureList");
const jsFeatures = [
  "DOM Manipulation",
  "Event Handling",
  "Async Programming",
  "Arrow Functions",
  "Template Literals",
];

// Using a for loop to create list items
for (let i = 0; i < jsFeatures.length; i++) {
  const li = document.createElement("li");
  li.textContent = formatFeature(jsFeatures[i]);
  featureList.appendChild(li);
}

// Using forEach to log features in console
jsFeatures.forEach((feature, index) => {
  console.log(`Feature ${index + 1}: ${feature}`);
});


// Part 4: DOM Manipulation


// ================================
// Extra Feature: Countdown Animation (while loop)
// ================================

const startCountdownBtn = document.getElementById("startCountdown");
const countdownDisplay = document.getElementById("countdownDisplay");

function startCountdown() {
  let count = 5; // Starting point

  // Use a while loop to schedule countdown updates
  let delay = 0;
  while (count >= 0) {
    setTimeout(() => {
      countdownDisplay.textContent =
        count > 0 ? `⏳ Countdown: ${count}` : "🎉 Time's up!";
    }, delay);
    delay += 1000; // Each step happens after 1 second
    count--;
  }
}

startCountdownBtn.addEventListener("click", startCountdown);

