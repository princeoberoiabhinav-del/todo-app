const STORAGE_KEY = "todo-tasks";

const input = document.getElementById("taskInput");
const addButton = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTask(task) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = task.text;

  const del = document.createElement("span");
  del.className = "delete";
  del.textContent = "✖";
  del.setAttribute("role", "button");
  del.setAttribute("aria-label", `Delete task: ${task.text}`);

  del.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    saveTasks();
    li.remove();
  });

  li.append(span, del);
  taskList.appendChild(li);
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const task = { id: Date.now(), text };
  tasks.push(task);
  saveTasks();
  renderTask(task);

  input.value = "";
  input.focus();
}

addButton.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

tasks.forEach(renderTask);
