import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthButton from '../auth/AuthButton';
import MenuToggle from './MenuToggle';
import NavPageLinks from './NavPageLinks';

// Top navigation bar. On narrow screens the page links and Login/Logout button
// collapse into a menu opened by the hamburger toggle.
export default function Nav() {
  const { user } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav className="top-nav glow">
      <div className="nav-left">
        <Link className="nav-home" to="/">
          Lights Out
        </Link>
      </div>
      <MenuToggle open={menuOpen} onToggle={() => setMenuOpen((open) => !open)} />
      <div className={`nav-center${menuOpen ? ' is-open' : ''}`} id="primary-links">
        {/* Page links are only shown to signed-in users. */}
        {user && <NavPageLinks />}
        <AuthButton className="nav-link nav-login nav-login-mobile" />
      </div>
      <div className="nav-right">
        <AuthButton className="nav-login" />
      </div>
    </nav>
  );
}
