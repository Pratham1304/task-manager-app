const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');
const cors = require('cors');

const app = express();


const allowedOrigins = [
  'http://localhost:5173', // Your local frontend
  'https://your-frontend-app.vercel.app' // You'll update this after deployment
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));
app.use(express.json());

app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Task Manager API is running');
});

module.exports = app;