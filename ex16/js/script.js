const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const todoCounter = document.getElementById("todoCounter");

let nextId = 4;
let tasks = [
    { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, title: "Làm bài tập CSS Grid", done: false },
    { id: 3, title: "Quay video OBS nộp bài", done: false }
];

function updateCounter() {
    const remaining = tasks.filter((task) => !task.done).length;
    todoCounter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.dataset.id = String(task.id);
        if (task.done) {
            li.classList.add("done");
        }

        const checkBox = document.createElement("span");
        checkBox.className = "o-kiem";
        checkBox.setAttribute("role", "checkbox");
        checkBox.setAttribute("aria-checked", String(task.done));
        checkBox.setAttribute("tabindex", "0");
        checkBox.setAttribute("aria-label", `Đánh dấu hoàn thành: ${task.title}`);

        const titleSpan = document.createElement("span");
        titleSpan.className = "ten-viec";
        titleSpan.textContent = task.title;

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "nut-xoa";
        deleteBtn.textContent = "Xoá";
        deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.title}`);

        li.appendChild(checkBox);
        li.appendChild(titleSpan);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    updateCounter();
}

function addTask(title) {
    const trimmed = title.trim();
    if (!trimmed) {
        return;
    }

    tasks.push({
        id: nextId++,
        title: trimmed,
        done: false
    });
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
    );
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
}

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
});

todoList.addEventListener("click", (event) => {
    const li = event.target.closest("li");
    if (!li) {
        return;
    }

    const id = Number(li.dataset.id);
    if (event.target.closest(".nut-xoa")) {
        deleteTask(id);
        return;
    }

    toggleTask(id);
});

todoList.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") {
        const checkBox = event.target.closest(".o-kiem");
        if (!checkBox) {
            return;
        }
        event.preventDefault();
        const li = checkBox.closest("li");
        if (li) {
            toggleTask(Number(li.dataset.id));
        }
    }
});

renderTasks();
