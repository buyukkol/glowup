import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/Layout.css';

export const Layout = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            Community Forum
          </Link>
          <nav className="nav">
            <Link to="/">Posts</Link>
            {isAuthenticated && user?.role === 'admin' && (
              <Link to="/admin">Admin</Link>
            )}
            {isAuthenticated ? (
              <>
                <span className="username">
                  {user?.username}
                  {user?.role === 'admin' && <span className="badge">Admin</span>}
                </span>
                <button onClick={logout} className="btn-link">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </nav>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>&copy; 2024 Community Forum MVP</p>
      </footer>
    </div>
  );
};
