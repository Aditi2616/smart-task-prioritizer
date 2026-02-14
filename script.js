console.log("NEW VERSION LOADED"); // <-- check ke liye

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const name = document.getElementById("taskName").value;
  const deadline = document.getElementById("deadline").value;
  const priority = document.getElementById("priority").value;
  const effort = document.getElementById("effort").value;

  if (!name) return alert("Enter task name");

  tasks.push({
    id: Date.now(),
    name,
    deadline,
    priority,
    effort,
    completed: false
  });

  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function toggleComplete(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const table = document.getElementById("taskTable");
  table.innerHTML = "";

  tasks.forEach(task => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td style="${task.completed ? 'text-decoration:line-through' : ''}">
        ${task.name}
      </td>
      <td>${task.deadline || "-"}</td>
      <td>${task.priority}</td>
      <td>${task.effort || "-"} min</td>
      <td>
        <button onclick="toggleComplete(${task.id})">✔</button>
        <button onclick="deleteTask(${task.id})">❌</button>
      </td>
    `;

    table.appendChild(row);
  });
}

renderTasks();


