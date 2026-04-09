const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');

const app = express();

// ✅ Robust CORS setup
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://task-manager-app-wood-eight.vercel.app' // double‑check spelling
  ],
  credentials: true,
  optionsSuccessStatus: 200 // for legacy browsers
}));

// ✅ Explicitly handle preflight OPTIONS requests for all routes
app.options('*', cors());

app.use(express.json());
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Task Manager API is running');
});

module.exports = app;