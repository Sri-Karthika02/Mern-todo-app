import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page home-page">
      <section className="hero">
        <h1>Welcome to MERN Auth Todo App</h1>
        <p className="hero-subtitle">
          A full-stack todo application with secure user authentication.
          Manage your tasks efficiently with a modern, responsive interface.
        </p>
      </section>

      <section className="card features-card">
        <h2>Features</h2>
        <ul className="features-list">
          <li>User registration and login with JWT authentication</li>
          <li>Create, edit, delete, and complete todos</li>
          <li>Filter todos by completed or pending status</li>
          <li>Personal dashboard with task statistics</li>
          <li>Secure password hashing with bcrypt</li>
          <li>Protected routes for authenticated users only</li>
        </ul>
      </section>

      <section className="card cta-card">
        <h2>Get Started</h2>
        <p>Sign up or log in to start managing your todos today.</p>
        <div className="cta-buttons">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="btn btn-primary">
                Go to Dashboard
              </Link>
              <Link to="/todos" className="btn btn-secondary">
                View Todos
              </Link>
            </>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="card tech-card">
        <h2>Tech Stack</h2>
        <div className="tech-badges">
          <span className="badge">MongoDB</span>
          <span className="badge">Express.js</span>
          <span className="badge">React.js</span>
          <span className="badge">Node.js</span>
          <span className="badge">JWT</span>
          <span className="badge">Axios</span>
        </div>
      </section>
    </div>
  );
}

export default Home;
