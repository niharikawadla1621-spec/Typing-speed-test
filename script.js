
const passage = "The quick brown fox jumps over the lazy dog. Practice makes a person perfect.";

const passageElement = document.getElementById("passage");
const typingArea = document.getElementById("typingArea");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

let timeLeft = 60;
let timer = null;
let started = false;
let finished = false;
let correctCharacters = 0;

// Display passage character by character
function displayPassage() {
    passageElement.innerHTML = "";

    for (let char of passage) {
        const span = document.createElement("span");
        span.textContent = char;
        span.className = "pending";
        passageElement.appendChild(span);
    }
}

// Start the typing test
function startTest() {
    if (started) return;

    started = true;
    finished = false;

    typingArea.disabled = false;
    typingArea.focus();

    startBtn.disabled = true;

    timer = setInterval(function() {
        timeLeft--;
        document.getElementById("time").textContent = timeLeft;

        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

// Check typed characters
typingArea.addEventListener("input", function() {
    if (!started || finished) return;

    const typedText = typingArea.value;

    if (typedText.length > passage.length) {
        typingArea.value = typedText.substring(0, passage.length);
    }

    const characters = passageElement.children;
    correctCharacters = 0;

    for (let i = 0; i < characters.length; i++) {
        if (i < typingArea.value.length) {
            if (typingArea.value[i] === passage[i]) {
                characters[i].className = "correct";
                correctCharacters++;
            } else {
                characters[i].className = "incorrect";
            }
        } else {
            characters[i].className = "pending";
        }
    }

    calculateResults();

    if (typingArea.value === passage) {
        finishTest();
    }
});

// Calculate WPM and accuracy
function calculateResults() {
    const typedText = typingArea.value;
    const elapsedTime = 60 - timeLeft;

    const wpm = elapsedTime > 0
        ? Math.round((correctCharacters / 5) / (elapsedTime / 60))
        : 0;

    const accuracy = typedText.length > 0
        ? Math.round((correctCharacters / typedText.length) * 100)
        : 0;

    document.getElementById("wpm").textContent = wpm;
    document.getElementById("accuracy").textContent = accuracy + "%";
}

// Finish the test
function finishTest() {
    clearInterval(timer);
    finished = true;
    started = false;

    typingArea.disabled = true;
    startBtn.disabled = false;

    calculateResults();

    document.getElementById("message").textContent =
        "Test Completed! Great Job!";
}

// Reset the test
function resetTest() {
    clearInterval(timer);

    timeLeft = 60;
    started = false;
    finished = false;
    correctCharacters = 0;

    typingArea.value = "";
    typingArea.disabled = true;

    document.getElementById("time").textContent = 60;
    document.getElementById("wpm").textContent = 0;
    document.getElementById("accuracy").textContent = "0%";
    document.getElementById("message").textContent = "";

    startBtn.disabled = false;

    displayPassage();
}

startBtn.addEventListener("click", startTest);
resetBtn.addEventListener("click", resetTest);

// Display passage when website opens
displayPassage();
