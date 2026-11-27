import { EXPLORE_CARDS } from '../../data/exploreCards';
import ContentSection from '../common/ContentSection';
import ExploreCard from './ExploreCard';

// Row of cards at the bottom of the home page, one per members-only page.
export default function ExploreCards({ onOpen }) {
  return (
    <ContentSection label="Explore Lights Out resources">
      <div className="explore">
        {EXPLORE_CARDS.map((card) => (
          <ExploreCard key={card.to} card={card} onOpen={onOpen} />
        ))}
      </div>
    </ContentSection>
  );
}
