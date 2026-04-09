import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'
});

export const getTasks = () => API.get('/tasks');
export const createTask = (title) => API.post('/tasks', { title });
export const updateTask = (id, updates) => API.patch(`/tasks/${id}`, updates);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);