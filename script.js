let startTime = 0
let elapsedTime = 0
let timerInterval
let running = false
let lapTimes = []

const display = document.getElementById("display")
const totalTimeEl = document.getElementById("totalTime")
const laps = document.getElementById("laps")

const startBtn = document.getElementById("startBtn")
const pauseBtn = document.getElementById("pauseBtn")
const resetBtn = document.getElementById("resetBtn")
const lapBtn = document.getElementById("lapBtn")
const themeToggle = document.getElementById("themeToggle")

function formatTime(ms) {

    let h = Math.floor(ms / 3600000)
    let m = Math.floor((ms % 3600000) / 60000)
    let s = Math.floor((ms % 60000) / 1000)
    let milli = ms % 1000

    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}:${String(milli).padStart(3,'0')}`

}

function updateDisplay() {

    display.textContent = formatTime(elapsedTime)
    totalTimeEl.textContent = formatTime(elapsedTime)

}

function startTimer() {

    if (running) return

    startTime = Date.now() - elapsedTime

    timerInterval = setInterval(() => {

        elapsedTime = Date.now() - startTime
        updateDisplay()

    }, 10)

    running = true

}

function pauseTimer() {

    if (!running) return

    clearInterval(timerInterval)
    running = false

}

function reset() {

    clearInterval(timerInterval)

    elapsedTime = 0
    lapTimes = []
    running = false

    laps.innerHTML = ""

    updateDisplay()
    saveToStorage()

}

function recordLap() {

    if (!running) return

    lapTimes.push(elapsedTime)

    renderLaps()
    saveToStorage()

}

function renderLaps() {

    laps.innerHTML = ""

    lapTimes.forEach((time, index) => {

        const li = document.createElement("li")

        li.innerHTML = `Lap ${index+1} - ${formatTime(time)}
<span class="deleteLap" onclick="deleteLap(${index})">✖</span>`

        laps.appendChild(li)

    })

}

function deleteLap(index) {

    lapTimes.splice(index, 1)

    renderLaps()
    saveToStorage()

}

function toggleTheme() {

    document.body.classList.toggle("light")

    localStorage.setItem(
        "theme",
        document.body.classList.contains("light") ? "light" : "dark"
    )

}

function saveToStorage() {

    localStorage.setItem("laps", JSON.stringify(lapTimes))

}

function loadFromStorage() {

    const savedLaps = JSON.parse(localStorage.getItem("laps"))
    const savedTheme = localStorage.getItem("theme")

    if (savedLaps) {

        lapTimes = savedLaps
        renderLaps()

    }

    if (savedTheme === "light") {

        document.body.classList.add("light")

    }

}

startBtn.addEventListener("click", startTimer)
pauseBtn.addEventListener("click", pauseTimer)
resetBtn.addEventListener("click", reset)
lapBtn.addEventListener("click", recordLap)
themeToggle.addEventListener("click", toggleTheme)

loadFromStorage()
updateDisplay()