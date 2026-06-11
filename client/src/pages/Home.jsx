import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const guestLinks = [
  { to: '/login', icon: '🔑', label: 'Login', desc: 'Sign in to your account' },
  { to: '/register', icon: '📝', label: 'Register', desc: 'Create a new account' },
];

const authLinks = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard', desc: 'View your task overview' },
  { to: '/todos', icon: '✅', label: 'Todos', desc: 'Manage your tasks' },
  { to: '/profile', icon: '👤', label: 'Profile', desc: 'View your account' },
];

function Home() {
  const { isAuthenticated, user } = useAuth();
  const links = isAuthenticated ? authLinks : guestLinks;

  return (
    <div className="page home-page">
      <header className="page-header home-header">
        <h1>TodoApp</h1>
        <p>
          {isAuthenticated
            ? `Welcome, ${user?.name}. Choose a page below.`
            : 'Choose a page to get started.'}
        </p>
      </header>

      <nav className="home-nav-grid" aria-label="Application pages">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="nav-menu-item">
            <span className="nav-menu-icon">{link.icon}</span>
            <span className="nav-menu-text">{link.label}</span>
            <span className="nav-menu-desc">{link.desc}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default Home;
