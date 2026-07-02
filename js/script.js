// ======================
// CLOCK & GREETING
// ======================

const greeting = document.getElementById("greeting");
const clock = document.getElementById("clock");
const date = document.getElementById("date");

function updateDateTime() {
    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

    date.innerHTML = now.toDateString();

    const hour = now.getHours();

    if (hour < 12) {
        greeting.innerHTML = "Good Morning";
    } else if (hour < 18) {
        greeting.innerHTML = "Good Afternoon";
    } else {
        greeting.innerHTML = "Good Evening";
    }
}

setInterval(updateDateTime, 1000);
updateDateTime();


// ======================
// CUSTOM NAME
// ======================

const nameInput = document.getElementById("nameInput");
const saveName = document.getElementById("saveName");
const username = document.getElementById("username");

function loadName() {
    const name = localStorage.getItem("username");

    if (name) {
        username.innerHTML = name;
        nameInput.value = name;
    }
}

saveName.onclick = function () {

    localStorage.setItem("username", nameInput.value);

    loadName();

};

loadName();


// ======================
// DARK MODE
// ======================

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.innerHTML = "☀️ Light Mode";
}

themeBtn.onclick = function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML = "🌙 Dark Mode";

    }

};


// ======================
// TODO LIST
// ======================

const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `

            <input type="checkbox" ${task.done ? "checked" : ""}>

            <span class="task-text ${task.done ? "done" : ""}">
                ${task.text}
            </span>

            <div class="actions">

                <button onclick="editTask(${index})">Edit</button>

                <button onclick="deleteTask(${index})">Delete</button>

            </div>

        `;

        li.querySelector("input").onchange = function () {

            task.done = this.checked;

            saveTasks();

            renderTasks();

        };

        taskList.appendChild(li);

    });

}

addTask.onclick = function () {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Task cannot be empty");
        return;
    }

    const duplicate = tasks.some(task =>
        task.text.toLowerCase() === text.toLowerCase()
    );

    if (duplicate) {
        alert("Task already exists");
        return;
    }

    tasks.push({
        text: text,
        done: false
    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

};

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();

}

function editTask(index) {

    const newTask = prompt("Edit Task", tasks[index].text);

    if (newTask == null) return;

    if (newTask.trim() == "") return;

    tasks[index].text = newTask.trim();

    saveTasks();

    renderTasks();

}

renderTasks();


// ======================
// POMODORO TIMER
// ======================

const timer = document.getElementById("timer");

const startTimer = document.getElementById("startTimer");

const stopTimer = document.getElementById("stopTimer");

const resetTimer = document.getElementById("resetTimer");

let seconds = 1500;

let interval = null;

function updateTimer() {

    const min = Math.floor(seconds / 60);

    const sec = seconds % 60;

    timer.innerHTML =
        `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

}

startTimer.onclick = function () {

    if (interval) return;

    interval = setInterval(function () {

        if (seconds > 0) {

            seconds--;

            updateTimer();

        } else {

            clearInterval(interval);

            interval = null;

            alert("Time's Up!");

        }

    }, 1000);

};

stopTimer.onclick = function () {

    clearInterval(interval);

    interval = null;

};

resetTimer.onclick = function () {

    clearInterval(interval);

    interval = null;

    seconds = 1500;

    updateTimer();

};

updateTimer();


// ======================
// QUICK LINKS
// ======================

const linkName = document.getElementById("linkName");

const linkUrl = document.getElementById("linkUrl");

const addLink = document.getElementById("addLink");

const linkList = document.getElementById("linkList");

let links = JSON.parse(localStorage.getItem("links")) || [];

function saveLinks() {

    localStorage.setItem("links", JSON.stringify(links));

}

function renderLinks() {

    linkList.innerHTML = "";

    links.forEach((link, index) => {

        const li = document.createElement("li");

        li.innerHTML = `

            <a href="${link.url}" target="_blank">
                ${link.name}
            </a>

            <button onclick="deleteLink(${index})">
                Delete
            </button>

        `;

        linkList.appendChild(li);

    });

}

addLink.onclick = function () {

    if (linkName.value == "" || linkUrl.value == "") {

        alert("Complete all fields");

        return;

    }

    links.push({

        name: linkName.value,

        url: linkUrl.value

    });

    saveLinks();

    renderLinks();

    linkName.value = "";

    linkUrl.value = "";

};

function deleteLink(index) {

    links.splice(index, 1);

    saveLinks();

    renderLinks();

}

renderLinks();