import Modal from './Modal';

// A modal with one line of text and a row of buttons. The buttons are passed as
// children, so each dialog decides its own actions.
export default function MessageDialog({ open, onClose, label, message, messageId, children }) {
  return (
    <Modal open={open} onClose={onClose} label={label}>
      <p id={messageId}>{message}</p>
      <div className="sign-in-actions">{children}</div>
    </Modal>
  );
}
