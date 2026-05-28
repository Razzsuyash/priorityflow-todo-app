import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    const formattedDueDate = dueDate ? new Date(dueDate).toISOString() : null;

    const success = await onAdd({
      title: title.trim(),
      description: description.trim() || null,
      priority,
      due_date: formattedDueDate,
    });

    if (success) {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
    }
    setLoading(false);
  };

  return (
    <div className="sidebar-panel glass-panel">
      <h2 className="panel-title">
        <PlusCircle size={20} style={{ color: 'var(--accent-primary)' }} />
        Create Task
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="todo-title">Task Title</label>
          <input
            className="input-field"
            type="text"
            id="todo-title"
            required
            placeholder="e.g. Design Landing Page"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="todo-desc">Description (Optional)</label>
          <textarea
            className="input-field"
            id="todo-desc"
            rows="3"
            placeholder="Provide context or details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ resize: 'none' }}
          ></textarea>
        </div>

        <div className="form-select-row form-group">
          <div>
            <label className="form-label" htmlFor="todo-priority">Priority</label>
            <select
              className="input-field"
              id="todo-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="form-label" htmlFor="todo-date">Due Date</label>
            <input
              className="input-field"
              type="datetime-local"
              id="todo-date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '0.5rem' }}
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner spinner-sm"></span>
              Creating...
            </>
          ) : (
            <>
              <PlusCircle size={18} />
              Add Task
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default TodoForm;
