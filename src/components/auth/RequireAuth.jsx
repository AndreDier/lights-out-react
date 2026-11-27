import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Full-screen "Authenticating..." message shown while Firebase restores the session.
function AuthenticatingScreen() {
  return (
    <div className="auth-data">
      <div className="auth-loading" role="status" aria-live="polite">
        Authenticating...
      </div>
    </div>
  );
}

// Guards a route: shows the loading screen until Firebase has resolved the
// session, then renders the page or sends the visitor home.
export default function RequireAuth({ children }) {
  const { user, ready } = useAuth();

  if (!ready) return <AuthenticatingScreen />;
  if (!user) return <Navigate to="/" replace />;
  return children;
}
