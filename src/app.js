const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// Serve static frontend
app.use(express.static(path.join(__dirname, '../public')));

// Todo routes
const todoRoutes = require('./routes/todos');
app.use('/todos', todoRoutes);

module.exports = app;

// Start server only if not in test mode
if (require.main === module) {
  app.listen(3000, () => console.log("Server running on port 3000"));
}
