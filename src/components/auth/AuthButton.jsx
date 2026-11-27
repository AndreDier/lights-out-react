import { useAuth } from '../../context/AuthContext';
import { useGoogleSignIn, useSignOut } from '../../hooks/useAuthActions';

// "Login" / "Logout" button in the nav bar. The nav renders two copies (one in
// the mobile menu, one on the right for desktop); `className` sets which.
export default function AuthButton({ className }) {
  const { user, ready } = useAuth();
  const signIn = useGoogleSignIn();
  const signOut = useSignOut();

  const stateClass = user ? 'logout-button' : 'login-button';
  // Stay hidden until Firebase reports the auth state, so the label never flashes.
  const hiddenClass = ready ? '' : ' auth-hidden';

  return (
    <button
      className={`${className} ${stateClass}${hiddenClass}`}
      type="button"
      onClick={user ? signOut : () => signIn()}
    >
      {user ? 'Logout' : 'Login'}
    </button>
  );
}
