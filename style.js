let startTime = 0;
let elapsedTime = 0;
let timer = null;

function updateDisplay() {
    let time = elapsedTime;

    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("display").textContent =
        `${hours}:${minutes}:${seconds}`;
}

function start() {
    if (timer !== null) return;

    startTime = Date.now() - elapsedTime;

    timer = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 1000);
}

function pause() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    clearInterval(timer);
    timer = null;

    elapsedTime = 0;
    updateDisplay();

    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (timer === null) return;

    let lapTime = document.getElementById("display").textContent;

    let li = document.createElement("li");
    li.textContent = `Lap ${document.getElementById("laps").children.length + 1}: ${lapTime}`;

    document.getElementById("laps").appendChild(li);
}

updateDisplay();