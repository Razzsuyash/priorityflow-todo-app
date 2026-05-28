import React, { useState, useEffect, useCallback } from 'react';
import { useAuth, API_BASE_URL } from '../App';
import Layout from '../components/Layout';
import DashboardStats from '../components/DashboardStats';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import { Search, Loader2, Sparkles } from 'lucide-react';

function Dashboard() {
  const { token } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (status === 'active') params.append('completed', 'false');
      if (status === 'completed') params.append('completed', 'true');
      if (priority !== 'all') params.append('priority', priority);
      if (search.trim()) params.append('search', search.trim());

      const response = await fetch(`${API_BASE_URL}/api/todos?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      }
    } catch (err) {
      console.error("Failed to fetch todos", err);
    } finally {
      setLoading(false);
    }
  }, [token, status, priority, search]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchTodos();
    }, 300);

    return () => clearTimeout(handler);
  }, [fetchTodos]);

  const handleAddTodo = async (todoData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(todoData)
      });
      if (response.ok) {
        const newTodo = await response.json();
        setTodos(prev => [newTodo, ...prev]);
        return true;
      }
    } catch (err) {
      console.error("Error adding todo", err);
    }
    return false;
  };

  const handleToggleTodo = async (id, completedStatus) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ completed: completedStatus })
      });
      if (response.ok) {
        const updated = await response.json();
        setTodos(prev => prev.map(t => t.id === id ? updated : t));
      }
    } catch (err) {
      console.error("Error toggling todo", err);
    }
  };

  const handleUpdateTodo = async (id, fields) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(fields)
      });
      if (response.ok) {
        const updated = await response.json();
        setTodos(prev => prev.map(t => t.id === id ? updated : t));
        return true;
      }
    } catch (err) {
      console.error("Error updating todo", err);
    }
    return false;
  };

  const handleDeleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        setTodos(prev => prev.filter(t => t.id !== id));
      }
    } catch (err) {
      console.error("Error deleting todo", err);
    }
  };

  return (
    <Layout>
      <div className="dashboard-container">
        <DashboardStats todos={todos} />

        <div className="dashboard-main">
          <TodoForm onAdd={handleAddTodo} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="filters-bar glass-panel">
              <div className="search-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  className="input-field"
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="filter-options">
                <select
                  className="filter-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>

                <select
                  className="filter-select"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="all">All Priorities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="loading-container glass-panel">
                <Loader2 className="spinner" size={32} />
              </div>
            ) : todos.length > 0 ? (
              <div className="todos-list-container">
                {todos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={handleToggleTodo}
                    onDelete={handleDeleteTodo}
                    onUpdate={handleUpdateTodo}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state glass-panel">
                <Sparkles size={40} style={{ opacity: 0.5 }} />
                <h3>No tasks found</h3>
                <p>Try clearing filters or add a new task to get started!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
