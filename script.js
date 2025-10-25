let text = "";
let typedChars = 0, errors = 0;
let startTime;
const typingSound = new Audio('typing-sound.mp3');
let isSoundEnabled = false; // Start with sound disabled

const input = document.getElementById("inputText");
const startBtn = document.getElementById("startBtn");
const displayArea = document.getElementById("displayArea");
const results = document.getElementById("results");
const restartBtn = document.getElementById("restartBtn");
const backBtn = document.getElementById("backBtn");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const soundOnIcon = soundToggleBtn.querySelector(".sound-on");
const soundOffIcon = soundToggleBtn.querySelector(".sound-off");

startBtn.addEventListener("click", () => {
    text = input.value;
    if (!text.trim()) return alert("Enter text!");

    input.classList.add("hide");
    startBtn.classList.add("hide");
    displayArea.classList.remove("hide");
    
    loadText();
    runTest();
});

function loadText() {
    displayArea.innerHTML = "";

    [...text].forEach(char => {
        const span = document.createElement("span");
        span.classList.add("grey");
        span.textContent = char;
        displayArea.appendChild(span);
    });

    addCursor(0);
}

function addCursor(position) {
    const cursor = document.createElement("span");
    cursor.classList.add("cursor");
    displayArea.insertBefore(cursor, displayArea.childNodes[position]);
}

function runTest() {
    typedChars = 0;
    errors = 0;
    startTime = new Date();

    document.addEventListener("keydown", typingHandler);
}

function typingHandler(e) {
    const key = e.key;
    const spans = displayArea.querySelectorAll("span.grey, span.correct, span.wrong");

    if (key.length === 1 || key === " ") {
        // Play typing sound if enabled
        if (isSoundEnabled) {
            typingSound.currentTime = 0; // Reset sound to start
            typingSound.play();
        }

        const currentChar = text[typedChars];

        if (key === currentChar) {
            spans[typedChars].classList.replace("grey", "correct");
        } else {
            spans[typedChars].classList.replace("grey", "wrong");
            errors++;
        }

        typedChars++;
        document.querySelector(".cursor").remove();
        addCursor(typedChars);

        if (typedChars >= text.length) finishTest();
    }
}

function finishTest() {
    document.removeEventListener("keydown", typingHandler);

    const timeTaken = (new Date() - startTime) / 1000;
    const wpm = Math.round((typedChars / 5) / (timeTaken / 60));
    const accuracy = ((typedChars - errors) / typedChars) * 100;

    document.getElementById("time").textContent = timeTaken.toFixed(1);
    document.getElementById("wpm").textContent = wpm;
    document.getElementById("accuracy").textContent = accuracy.toFixed(1) + "%";

    results.classList.remove("hide");
}

restartBtn.addEventListener("click", () => {
    // Save the current text
    const currentText = text;
    
    // Reset the interface
    displayArea.classList.add("hide");
    results.classList.add("hide");
    input.classList.remove("hide");
    startBtn.classList.remove("hide");
    
    // Restore the text to input
    input.value = currentText;
    
    // Reset counters
    typedChars = 0;
    errors = 0;
    
    // Remove typing event listener
    document.removeEventListener("keydown", typingHandler);
});

// Sound toggle functionality
soundToggleBtn.addEventListener("click", () => {
    isSoundEnabled = !isSoundEnabled;
    soundOnIcon.classList.toggle("hide");
    soundOffIcon.classList.toggle("hide");
});

// Back button functionality
backBtn.addEventListener("click", () => {
    if (displayArea.classList.contains("hide")) {
        // If we're at the start, just reload
        location.reload();
    } else {
        // If we're in the test, go back to input
        document.removeEventListener("keydown", typingHandler);
        displayArea.classList.add("hide");
        results.classList.add("hide");
        input.classList.remove("hide");
        startBtn.classList.remove("hide");
        input.value = text;
        typedChars = 0;
        errors = 0;
    }
});
