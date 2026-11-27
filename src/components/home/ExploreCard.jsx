import { asset } from '../../lib/asset';
import { ExploreBar } from '../common/SectionBar';

// One card linking to a members-only page: image, one-line description and a button.
// The page decides what a click does (go there, or ask the visitor to sign in first).
export default function ExploreCard({ card, onOpen }) {
  return (
    <div className="explore-card">
      <div className="explore-card-img">
        <img className="explore-img-window" src={asset(card.image)} alt={card.alt} />
        <ExploreBar />
      </div>
      <div className="explore-card-info">
        <p>{card.text}</p>
      </div>
      <div className="explore-card-button">
        <a
          href={`#${card.to}`}
          className="silent-link button"
          onClick={(event) => onOpen(event, card)}
        >
          {card.label}
        </a>
      </div>
    </div>
  );
}
