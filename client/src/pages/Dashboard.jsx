import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getTodos } from '../services/todoService.js';

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getTodos();
        setStats(data.stats);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="page dashboard-page">
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back, <strong>{user?.name}</strong>!</p>
      </header>

      {loading ? (
        <div className="loading-container">
          <div className="spinner" />
          <p>Loading statistics...</p>
        </div>
      ) : (
        <section className="stats-grid">
          <div className="card stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total Todos</span>
          </div>
          <div className="card stat-card stat-completed">
            <span className="stat-number">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="card stat-card stat-pending">
            <span className="stat-number">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
        </section>
      )}

      <section className="card nav-menu-card">
        <h2>Quick Navigation</h2>
        <div className="nav-menu-grid">
          <Link to="/todos" className="nav-menu-item">
            <span className="nav-menu-icon">📝</span>
            <span className="nav-menu-text">Manage Todos</span>
            <span className="nav-menu-desc">Create, edit, and complete tasks</span>
          </Link>
          <Link to="/profile" className="nav-menu-item">
            <span className="nav-menu-icon">👤</span>
            <span className="nav-menu-text">View Profile</span>
            <span className="nav-menu-desc">See your account information</span>
          </Link>
          <Link to="/todos" className="nav-menu-item">
            <span className="nav-menu-icon">✅</span>
            <span className="nav-menu-text">Pending Tasks</span>
            <span className="nav-menu-desc">{stats.pending} tasks remaining</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
