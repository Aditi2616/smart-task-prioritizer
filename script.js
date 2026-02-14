let tasks = [];

function calculateScore(task) {
  const weight = {Low:1, Medium:2, High:3};

  let daysLeft =
    (new Date(task.deadline) - new Date()) / (1000*60*60*24);

  let urgency = daysLeft <= 2 ? 3 :
                daysLeft <= 5 ? 2 : 1;

  return (weight[task.priority] * 2) + urgency - (task.effort / 60);
}

function getLabel(score){
  if(score >= 6) return "🔥 Focus Now";
  if(score >= 4) return "⚡ Do Soon";
  return "🕓 Can Wait";
}

function addTask(){
  let task = {
    name: document.getElementById("taskName").value,
    deadline: document.getElementById("deadline").value,
    priority: document.getElementById("priority").value,
    effort: document.getElementById("effort").value
  };

  tasks.push(task);

  tasks.sort((a,b)=>calculateScore(b)-calculateScore(a));

  renderTasks();
}

function renderTasks(){
  let table = document.getElementById("taskTable");
  table.innerHTML = "";

  tasks.forEach(t=>{
    let score = calculateScore(t);

    let row = `
      <tr>
        <td>${t.name}</td>
        <td>${t.deadline}</td>
        <td>${t.priority}</td>
        <td>${t.effort} min</td>
        <td>${getLabel(score)}</td>
      </tr>
    `;

    table.innerHTML += row;
  });
}
