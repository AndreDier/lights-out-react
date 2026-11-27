// Hamburger button that opens and closes the mobile navigation menu.
// The three spans are drawn as the icon's bars in CSS.
export default function MenuToggle({ open, onToggle }) {
  return (
    <button
      className="nav-toggle"
      type="button"
      aria-expanded={open}
      aria-controls="primary-links"
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      onClick={onToggle}
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  );
}
