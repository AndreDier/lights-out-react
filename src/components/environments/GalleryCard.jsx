// One clickable card in the selection gallery. `position` is the card's
// 1-based place in the grid and sets its id (card1, card2, ...).
export default function GalleryCard({ position, onSelect, children }) {
  return (
    <div className="two-step-card">
      <button id={`card${position}`} type="button" onClick={onSelect}>
        {children}
      </button>
    </div>
  );
}
