import { useState } from 'react';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleToggle = async () => {
    setLoading(true);
    try {
      await onToggle(task._id, !task.completed);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this task?')) return;
    setLoading(true);
    try {
      await onDelete(task._id);
    } finally {
      setLoading(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;
    setLoading(true);
    try {
      await onEdit(task._id, editTitle.trim());
      setIsEditing(false);
    } catch (err) {
      alert('Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <li className={`task-item ${loading ? 'disabled' : ''} ${isEditing ? 'editing' : ''}`}>
      {!isEditing ? (
        <>
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={handleToggle}
            disabled={loading}
          />
          <span className={`task-title ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </span>
          <div className="task-actions">
            <button
              className="edit-btn"
              onClick={() => setIsEditing(true)}
              disabled={loading}
              title="Edit task"
            >
              ✎
            </button>
            <button
              className="delete-btn"
              onClick={handleDelete}
              disabled={loading}
              title="Delete task"
            >
              🗑
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={handleEditSubmit} style={{ display: 'flex', width: '100%', gap: '0.5rem' }}>
          <input
            type="text"
            className="edit-input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            autoFocus
          />
          <button type="submit" className="save-btn">Save</button>
          <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
        </form>
      )}
    </li>
  );
};

export default TaskItem;