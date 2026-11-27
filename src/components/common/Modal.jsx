import { useEffect, useRef } from 'react';

// Wrapper around the native <dialog> element.
// - `open` controls showModal()/close()
// - clicking the backdrop (outside the dialog box) or pressing Esc calls onClose
export default function Modal({ open, onClose, className = 'sign-in-dialog', label, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleClick(event) {
    const dialog = ref.current;
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      onClose?.();
    }
  }

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onClick={handleClick}
      // Fired by Esc or dialog.close(); keep React state in sync.
      onClose={() => open && onClose?.()}
    >
      {children}
    </dialog>
  );
}
