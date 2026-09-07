/* =====================================
   THOUGHT JOURNAL
===================================== */

function saveThought() {

    const thought = document.getElementById("thought");
    const message = document.getElementById("journalMessage");

    if (thought.value.trim() === "") {

        message.textContent = "Please write something first.";

        return;
    }

    localStorage.setItem("userThought", thought.value);

    message.textContent =
        "Your thought has been saved successfully. 💜";

}


/* =====================================
   BREATHING EXERCISE
===================================== */

function startBreathing() {

    const circle = document.getElementById("breathingCircle");
    const text = document.getElementById("breathingText");

    circle.classList.add("breathe-animation");

    text.textContent = "Breathe in... 🌿";

    setTimeout(function() {
        text.textContent = "Hold... 🧘";
    }, 3000);

    setTimeout(function() {
        text.textContent = "Breathe out... 🌬️";
    }, 5000);

    setTimeout(function() {
        text.textContent = "Well done! Take another breath. 💜";
    }, 8000);

}


/* =====================================
   MINDFULNESS
===================================== */

function mindfulnessMessage() {

    const message =
        document.getElementById("mindfulnessMessage");

    message.textContent =
        "Take a slow breath and focus on the present moment. 🌿";

}


/* =====================================
   MOOD TRACKER
===================================== */

function selectMood(mood) {

    const selectedMood =
        document.getElementById("selectedMood");

    selectedMood.textContent =
        "Today you are feeling: " + mood + " 💜";

    localStorage.setItem("todayMood", mood);

}