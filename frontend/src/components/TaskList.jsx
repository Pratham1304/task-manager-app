import { useState } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, error, onToggle, onDelete, onEdit }) => {
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.length - activeCount;

  if (loading) return <div className="loading-state">⏳ Loading tasks...</div>;
  if (error) return <div className="error-state">⚠️ Error: {error}</div>;

  return (
    <div className="task-list-container">
      {tasks.length > 0 && (
        <>
          <div className="filter-tabs">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({tasks.length})
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({activeCount})
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({completedCount})
            </button>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              {filter === 'all' ? '✨ No tasks yet. Add one above!' :
               filter === 'active' ? '🎉 All tasks completed! Great job!' :
               '📋 No completed tasks yet.'}
            </div>
          ) : (
            <ul className="task-list">
              {filteredTasks.map(task => (
                <TaskItem
                  key={task._id}
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))}
            </ul>
          )}

          <div className="task-stats">
            <span>{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
            {completedCount > 0 && (
              <button
                className="clear-completed-btn"
                onClick={() => {
                  const completedTasks = tasks.filter(t => t.completed);
                  completedTasks.forEach(t => onDelete(t._id));
                }}
              >
                Clear completed
              </button>
            )}
          </div>
        </>
      )}

      {tasks.length === 0 && !loading && !error && (
        <div className="empty-state">✨ Your task list is empty. Add a new task to get started!</div>
      )}
    </div>
  );
};

export default TaskList;