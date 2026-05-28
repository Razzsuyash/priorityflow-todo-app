import React from 'react';
import { ListTodo, CheckCircle2, Clock, Award } from 'lucide-react';

function DashboardStats({ todos }) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats-grid">
      <div className="stat-card glass-panel">
        <div className="stat-icon primary">
          <ListTodo size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
      </div>

      <div className="stat-card glass-panel">
        <div className="stat-icon success">
          <CheckCircle2 size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{completed}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      <div className="stat-card glass-panel">
        <div className="stat-icon warning">
          <Clock size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{pending}</span>
          <span className="stat-label">Pending</span>
        </div>
      </div>

      <div className="stat-card glass-panel">
        <div className="stat-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
          <Award size={24} />
        </div>
        <div className="stat-info" style={{ width: '100%', minWidth: '120px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="stat-value">{completionRate}%</span>
            <span className="stat-label">Progress</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${completionRate}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardStats;
