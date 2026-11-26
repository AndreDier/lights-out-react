import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Guards a route: shows the "Authenticating..." screen until Firebase has
// resolved the session, then renders the page or sends the visitor home.
export default function RequireAuth({ children }) {
  const { user, ready } = useAuth();

  if (!ready) {
    return (
      <div className="auth-data">
        <div className="auth-loading" role="status" aria-live="polite">
          Authenticating...
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/" replace />;

  return children;
}
