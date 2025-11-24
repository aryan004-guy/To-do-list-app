let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const list = document.getElementById("taskList");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    list.innerHTML += `
      <li>
        <span style="text-decoration:${t.done ? "line-through" : "none"}">
          ${t.text}
        </span>
        <span>
          <button onclick="toggle(${i})">✔</button>
          <button onclick="editTask(${i})">✎</button>
          <button onclick="del(${i})">🗑</button>
        </span>
      </li>`;
  });
}

function addTask() {
  const val = document.getElementById("taskInput").value.trim();
  if (!val) return;
  tasks.push({ text: val, done: false });
  save(); render();
  document.getElementById("taskInput").value = "";
}

function toggle(i) {
  tasks[i].done = !tasks[i].done;
  save(); render();
}

function editTask(i) {
  const t = prompt("Edit task", tasks[i].text);
  if (t !== null) tasks[i].text = t;
  save(); render();
}

function del(i) {
  tasks.splice(i, 1);
  save(); render();
}

render();
