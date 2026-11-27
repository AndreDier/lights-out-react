import MessageDialog from '../common/MessageDialog';

// Shown when a signed-out visitor clicks a members-only card on the home page.
// `pageLabel` is the card's button text, e.g. "Meet the Animals".
export default function SignInPromptDialog({ open, pageLabel, onCancel, onSignIn }) {
  return (
    <MessageDialog
      open={open}
      onClose={onCancel}
      label="sign-in-to-continue"
      message={`You need to sign in to ${pageLabel ?? ''}`}
      messageId="sign-in-message"
    >
      <button className="sign-in-cancel" id="cancel-sign-in" type="button" onClick={onCancel}>
        Cancel
      </button>
      <button className="button" id="continue-with-google" type="button" onClick={onSignIn}>
        Login with Google
      </button>
    </MessageDialog>
  );
}
