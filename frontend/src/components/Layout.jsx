import React from 'react';
import { useAuth } from '../App';
import { CheckSquare, LogOut } from 'lucide-react';

function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-layout">
      {/* SVG Gradient declaration for custom icons */}
      <svg style={{ width: 0, height: 0, position: 'absolute' }} aria-hidden="true" focusable="false">
        <linearGradient id="indigo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </svg>

      <nav className="navbar">
        <div className="nav-brand">
          <CheckSquare size={24} />
          <span>PriorityFlow</span>
        </div>
        {user && (
          <div className="nav-user">
            <span className="user-email">{user.email}</span>
            <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={logout}>
              <LogOut size={14} />
              Logout
            </button>
          </div>
        )}
      </nav>
      <main style={{ flex: 1 }}>{children}</main>
    </div>
  );
}

export default Layout;
