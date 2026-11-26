import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useErrorDialog } from '../context/ErrorDialogContext';
import { isPopupDismissed, signInWithGoogle, signOutUser } from '../lib/firebase';

const LINKS = [
  { to: '/environments', label: 'Environments' },
  { to: '/learn-more', label: 'Learn More' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Nav() {
  const { user, ready } = useAuth();
  const showError = useErrorDialog();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  async function login() {
    try {
      await signInWithGoogle();
    } catch (error) {
      if (!isPopupDismissed(error)) showError(error.message);
    }
  }

  async function logout() {
    try {
      await signOutUser();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Error signing out:', error);
      showError('Error signing out.');
    }
  }

  // Login/Logout button stays hidden until Firebase reports the auth state.
  const loginHidden = ready ? '' : ' auth-hidden';
  const loginState = user ? 'logout-button' : 'login-button';
  const loginProps = {
    type: 'button',
    onClick: user ? logout : login,
    children: user ? 'Logout' : 'Login',
  };

  return (
    <nav className="top-nav glow">
      <div className="nav-left">
        <Link className="nav-home" to="/">
          Lights Out
        </Link>
      </div>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-links"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <div className={`nav-center${menuOpen ? ' is-open' : ''}`} id="primary-links">
        {/* Page links are only shown to signed-in users. NavLink sets aria-current="page". */}
        {user &&
          LINKS.map((link) => (
            <NavLink key={link.to} className="nav-link auth" to={link.to}>
              {link.label}
            </NavLink>
          ))}
        <button
          className={`nav-link nav-login nav-login-mobile ${loginState}${loginHidden}`}
          {...loginProps}
        />
      </div>
      <div className="nav-right">
        <button className={`nav-login ${loginState}${loginHidden}`} {...loginProps} />
      </div>
    </nav>
  );
}
