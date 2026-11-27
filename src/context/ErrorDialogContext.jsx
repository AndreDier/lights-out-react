import { createContext, useCallback, useContext, useState } from 'react';
import MessageDialog from '../components/common/MessageDialog';

const ErrorDialogContext = createContext(() => {});

// App-wide error dialog. Any component can call `showError(message)` via useErrorDialog().
export function ErrorDialogProvider({ children }) {
  const [message, setMessage] = useState(null);

  const showError = useCallback((error) => {
    setMessage(error || 'Error: an unexpected error occurred');
  }, []);

  const close = () => setMessage(null);

  return (
    <ErrorDialogContext.Provider value={showError}>
      {children}
      <MessageDialog
        open={message !== null}
        onClose={close}
        label="error-message"
        message={message}
        messageId="error-message"
      >
        <button className="button" id="close-error-message" type="button" onClick={close}>
          Close
        </button>
      </MessageDialog>
    </ErrorDialogContext.Provider>
  );
}

export function useErrorDialog() {
  return useContext(ErrorDialogContext);
}
