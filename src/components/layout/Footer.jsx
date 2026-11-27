import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PASSWORD_HELP } from '../../data/passwordHelp';
import PasswordHelpDialog from '../auth/PasswordHelpDialog';

// Site footer: copyright line and a "Forgot / Change Password?" button that
// opens the password help dialog (which wording depends on whether the user is signed in).
export default function Footer() {
  const { user } = useAuth();
  const [passwordHelpOpen, setPasswordHelpOpen] = useState(false);
  const help = user ? PASSWORD_HELP.signedIn : PASSWORD_HELP.signedOut;

  return (
    <>
      <footer>
        <p>
          &copy;2026 Andreas Diercks -{' '}
          <a href="mailto:ardierc2@go.olemiss.edu">ardierc2@go.olemiss.edu</a>
        </p>
        <button
          className="button"
          id="password"
          type="button"
          onClick={() => setPasswordHelpOpen(true)}
        >
          {help.label}
        </button>
      </footer>

      <PasswordHelpDialog
        help={help}
        open={passwordHelpOpen}
        onClose={() => setPasswordHelpOpen(false)}
      />
    </>
  );
}
