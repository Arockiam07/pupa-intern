const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskController = require('./controllers/taskController');
const authController = require('./controllers/authController');

const app = express();
const PORT = 8000;
const MONGODB_URI = 'mongodb+srv://kevin:kevin@cluster0.ows7jj9.mongodb.net/todo';

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(error => console.error('MongoDB connection error:', error));

// Routes
app.get('/', (req, res) => {
    res.send(' Backend API is running!');
});
app.get('/api/tasks', (req, res, next) => {
    console.log('GET /api/tasks request received');
    taskController.getTasks(req, res, next);
});
app.post('/api/tasks', (req, res, next) => {
    console.log('POST /api/tasks request received:', req.body);
    taskController.createTask(req, res, next);
});
app.put('/api/tasks/:id', (req, res, next) => {
    taskController.updateTask(req, res, next);
});
app.post('/api/tasks/:id/comments', (req, res, next) => {
    taskController.addComment(req, res, next);
});
app.delete('/api/tasks/:id', (req, res, next) => {
    taskController.deleteTask(req, res, next);
});

// Auth Routes
app.post('/api/register', authController.register);
app.post('/api/login', authController.login);
app.get('/api/users', authController.getAllUsers);
app.put('/api/user/:id', authController.updateProfile);
app.delete('/api/user/:id', authController.deactivateAccount);

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error('SERVER ERROR:', err.stack);
    res.status(500).send({ message: 'Something went wrong!', error: err.message });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
