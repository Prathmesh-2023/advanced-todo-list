let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");
const filterCategory = document.getElementById("filterCategory");

if (taskForm) {
    taskForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let name = document.getElementById("taskName").value.trim();
        let category = document.getElementById("taskCategory").value;
        let date = document.getElementById("taskDate").value;

        if (!name) return alert("Please enter a task.");

        tasks.push({
            id: Date.now(),
            name,
            category,
            date,
            completed: false
        });

        saveTasks();
        renderTasks();
        taskForm.reset();
    });
}

function renderTasks() {
    if (!taskList) return;

    let filtered = tasks.filter(t =>
        t.name.toLowerCase().includes(searchTask.value.toLowerCase()) &&
        (filterCategory.value === "All" || t.category === filterCategory.value)
    );

    taskList.innerHTML = "";

    filtered.forEach(task => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${task.name}</td>
            <td>${task.category}</td>
            <td>${task.date || "—"}</td>
            <td><input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleTask(${task.id})"></td>
            <td><button class="action-btn" onclick="deleteTask(${task.id})">Delete</button></td>
        `;
        taskList.appendChild(row);
    });
}

function toggleTask(id) {
    let task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

if (searchTask) searchTask.addEventListener("input", renderTasks);
if (filterCategory) filterCategory.addEventListener("change", renderTasks);

renderTasks();

if (document.getElementById("totalTasks")) {
    document.getElementById("totalTasks").innerText = tasks.length;
    document.getElementById("completedTasks").innerText = tasks.filter(t => t.completed).length;
    document.getElementById("pendingTasks").innerText = tasks.filter(t => !t.completed).length;
}

let savedTheme = localStorage.getItem("theme") || "light";

function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

    let btn = document.getElementById("toggleTheme");

    if (btn) {
        if (theme === "dark") {
            btn.innerHTML = `<span id="themeIcon">☀️</span> Light Mode`;
        } else {
            btn.innerHTML = `<span id="themeIcon">🌙</span> Dark Mode`;
        }
    }
}

applyTheme(savedTheme);

let themeButton = document.getElementById("toggleTheme");
if (themeButton) {
    themeButton.addEventListener("click", () => {
        let newTheme = document.body.classList.contains("dark") ? "light" : "dark";
        localStorage.setItem("theme", newTheme);
        applyTheme(newTheme);
    });
}

let clearBtn = document.getElementById("clearData");
if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        if (confirm("Delete all tasks?")) {
            tasks = [];
            saveTasks();
            location.reload();
        }
    });
}
