import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleAdd = async (title) => {
    const { data } = await createTask(title);
    setTasks([data, ...tasks]);
  };

  const handleToggle = async (id, completed) => {
    const { data } = await updateTask(id, { completed });
    setTasks(tasks.map(t => t._id === id ? data : t));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter(t => t._id !== id));
  };

  const handleEdit = async (id, newTitle) => {
    const { data } = await updateTask(id, { title: newTitle });
    setTasks(tasks.map(t => t._id === id ? data : t));
  };

  return (
    <div className="app-container">
      <h1>✓ TaskFlow</h1>
      <TaskForm onAdd={handleAdd} />
      <TaskList
        tasks={tasks}
        loading={loading}
        error={error}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default App;