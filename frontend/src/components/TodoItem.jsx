import React, { useState } from 'react';
import { Trash2, Edit2, Calendar, Check, X } from 'lucide-react';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editDueDate, setEditDueDate] = useState(
    todo.due_date ? new Date(todo.due_date).toISOString().slice(0, 16) : ''
  );
  const [updating, setUpdating] = useState(false);

  const handleSave = async () => {
    if (!editTitle.trim()) return;
    setUpdating(true);
    const success = await onUpdate(todo.id, {
      title: editTitle.trim(),
      description: editDesc.trim() || null,
      priority: editPriority,
      due_date: editDueDate ? new Date(editDueDate).toISOString() : null,
    });
    if (success) {
      setIsEditing(false);
    }
    setUpdating(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDesc(todo.description || '');
    setEditPriority(todo.priority);
    setEditDueDate(todo.due_date ? new Date(todo.due_date).toISOString().slice(0, 16) : '');
    setIsEditing(false);
  };

  const formatDueDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`todo-card glass-panel ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <input
              className="input-field"
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Task Title"
              style={{ fontWeight: 600 }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <textarea
              className="input-field"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              placeholder="Task Description"
              rows="2"
              style={{ resize: 'none', fontSize: '0.9rem' }}
            />
          </div>
          <div className="form-select-row">
            <div>
              <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '0.25rem' }}>Priority</label>
              <select
                className="input-field"
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
                style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '0.25rem' }}>Due Date</label>
              <input
                className="input-field"
                type="datetime-local"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.25rem' }}>
            <button className="btn btn-secondary" onClick={handleCancel} disabled={updating} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
              <X size={14} />
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave} disabled={updating} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
              {updating ? (
                <span className="spinner spinner-sm"></span>
              ) : (
                <>
                  <Check size={14} />
                  Save
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="todo-checkbox-wrapper">
            <div
              className={`custom-checkbox ${todo.completed ? 'checked' : ''}`}
              onClick={() => onToggle(todo.id, !todo.completed)}
            >
              <Check size={14} strokeWidth={3} />
            </div>
          </div>

          <div className="todo-content">
            <h3 className={`todo-title ${todo.completed ? 'completed' : ''}`}>
              {todo.title}
            </h3>
            {todo.description && (
              <p className="todo-desc">{todo.description}</p>
            )}
            <div className="todo-meta">
              <span className={`badge badge-${todo.priority}`}>
                {todo.priority}
              </span>
              {todo.due_date && (
                <span className="badge badge-date">
                  <Calendar size={12} style={{ marginRight: '0.25rem' }} />
                  {formatDueDate(todo.due_date)}
                </span>
              )}
            </div>
          </div>

          <div className="todo-actions">
            <button
              className="btn-icon"
              onClick={() => setIsEditing(true)}
              title="Edit Task"
            >
              <Edit2 size={16} />
            </button>
            <button
              className="btn-icon danger"
              onClick={() => onDelete(todo.id)}
              title="Delete Task"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;
