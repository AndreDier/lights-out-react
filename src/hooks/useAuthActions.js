import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useErrorDialog } from '../context/ErrorDialogContext';
import { isPopupDismissed, signInWithGoogle, signOutUser } from '../lib/firebase';

// Returns `signIn(destination?)`: opens the Google sign-in popup and, if a
// destination route is given, goes there once signed in. Closing the popup is
// not treated as an error; any other failure is shown in the error dialog.
export function useGoogleSignIn() {
  const showError = useErrorDialog();
  const navigate = useNavigate();

  return useCallback(
    async (destination) => {
      try {
        await signInWithGoogle();
        if (destination) navigate(destination);
      } catch (error) {
        if (!isPopupDismissed(error)) showError(error.message);
      }
    },
    [navigate, showError],
  );
}

// Returns `signOut()`: signs the user out and sends them back to the home page.
export function useSignOut() {
  const showError = useErrorDialog();
  const navigate = useNavigate();

  return useCallback(async () => {
    try {
      await signOutUser();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Error signing out:', error);
      showError('Error signing out.');
    }
  }, [navigate, showError]);
}
