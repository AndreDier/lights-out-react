import { createContext, useCallback, useContext, useState } from 'react';
import Modal from '../components/Modal';

const ErrorDialogContext = createContext(() => {});

// App-wide error dialog. Call `showError(message)` from anywhere.
export function ErrorDialogProvider({ children }) {
  const [message, setMessage] = useState(null);

  const showError = useCallback((error) => {
    setMessage(error || 'Error: an unexpected error occurred');
  }, []);

  const close = () => setMessage(null);

  return (
    <ErrorDialogContext.Provider value={showError}>
      {children}
      <Modal open={message !== null} onClose={close} label="error-message">
        <p id="error-message">{message}</p>
        <div className="sign-in-actions">
          <button className="button" id="close-error-message" type="button" onClick={close}>
            Close
          </button>
        </div>
      </Modal>
    </ErrorDialogContext.Provider>
  );
}

export function useErrorDialog() {
  return useContext(ErrorDialogContext);
}
