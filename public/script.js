const API_URL = "http://localhost:3000/todos";  // FIXED

async function loadTodos() {
  const res = await fetch(API_URL);
  const todos = await res.json();

  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  todos.forEach((t) => {
    const div = document.createElement("div");
    div.className = "todo-item";

    div.innerHTML = `
      <span>${t.title}</span>
      <button onclick="deleteTodo('${t.id}')">Delete</button>
    `;

    list.appendChild(div);
  });
}

async function addTodo() {
  const input = document.getElementById("todo-input");
  const title = input.value.trim();
  if (!title) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  input.value = "";
  loadTodos();
}

async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadTodos();
}

document.getElementById("add-btn").addEventListener("click", addTodo);

loadTodos();
