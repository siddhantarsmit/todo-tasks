const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Todo routes
const todoRoutes = require('./routes/todos');
app.use('/todos', todoRoutes);

// Serve static frontend if needed
app.use(express.static(path.join(__dirname, '../public')));

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => console.log("Server running on port 3000"));
}
