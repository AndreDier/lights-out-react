import MessageDialog from '../common/MessageDialog';

// Explains where to reset or change a password and links to Google Accounts.
// `help` is one of the entries in data/passwordHelp.js.
export default function PasswordHelpDialog({ help, open, onClose }) {
  return (
    <MessageDialog
      open={open}
      onClose={onClose}
      label="password-error-message"
      message={help.text}
      messageId="password-error-message"
    >
      <button className="sign-in-cancel" id="close-password-message" type="button" onClick={onClose}>
        Close
      </button>
      <button
        className="button"
        id="continue-to-google"
        type="button"
        onClick={() => window.open(help.url, '_blank', 'noopener')}
      >
        To Google Accounts
      </button>
    </MessageDialog>
  );
}
