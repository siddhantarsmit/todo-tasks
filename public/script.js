const API_URL = "http://localhost:3000";

async function loadTodos() {
  const res = await fetch(`${API_URL}/todos`);
  const todos = await res.json();

  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  todos.forEach((t) => {
    const div = document.createElement("div");
    div.className = "todo-item";

    div.innerHTML = `
      <span class="${t.completed ? "completed" : ""}">${t.title}</span>
      <div>
        <button onclick="toggleTodo(${t.id}, ${!t.completed})">
          ${t.completed ? "Undo" : "Done"}
        </button>
        <button onclick="deleteTodo(${t.id})">Delete</button>
      </div>
    `;

    list.appendChild(div);
  });
}

async function addTodo() {
  const input = document.getElementById("todo-input");
  const title = input.value.trim();
  if (!title) return;

  await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  input.value = "";
  loadTodos();
}

async function toggleTodo(id, completed) {
  await fetch(`${API_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed })
  });
  loadTodos();
}

async function deleteTodo(id) {
  await fetch(`${API_URL}/todos/${id}`, { method: "DELETE" });
  loadTodos();
}

loadTodos();
    