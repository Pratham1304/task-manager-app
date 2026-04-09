const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');

const app = express();

// Apply CORS to all routes (automatically handles preflight OPTIONS)
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://task-manager-app-wood-eight.vercel.app'
  ],
  credentials: true
}));

app.use(express.json());
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Task Manager API is running');
});

module.exports = app;