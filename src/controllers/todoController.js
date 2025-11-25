const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/todos.json');

// Helper: read JSON file
function readTodos() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
    return [];
  }

  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}


// Helper: write JSON
function writeTodos(todos) {
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
}

exports.getTodos = (req, res) => {
  const todos = readTodos();
  res.json(todos);
};

exports.addTodo = (req, res) => {
  const todos = readTodos();
  const newTodo = {
    id: Date.now().toString(),
    title: req.body.title || "",
    completed: false,
  };

  todos.push(newTodo);
  writeTodos(todos);

  res.status(201).json(newTodo);
};

exports.updateTodo = (req, res) => {
  const { id } = req.params;
  const todos = readTodos();
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todos[index] = {
    ...todos[index],
    ...req.body,
  };

  writeTodos(todos);
  res.json(todos[index]);
};

exports.deleteTodo = (req, res) => {
  const { id } = req.params;
  let todos = readTodos();

  const exists = todos.some(t => t.id === id);
  if (!exists) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todos = todos.filter(todo => todo.id !== id);
  writeTodos(todos);

  res.json({ message: "Todo deleted" });
};