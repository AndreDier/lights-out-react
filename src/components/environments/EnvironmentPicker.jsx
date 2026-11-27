import { useRef } from 'react';
import { ENVIRONMENT_CARDS } from '../../data/environmentCards';
import { asset } from '../../lib/asset';
import { ExploreBar } from '../common/SectionBar';
import GalleryCard from './GalleryCard';

// Step one: a card for each habitat. When one is chosen, it reports the index
// and the current size of each card image, so the next step's loading spinners
// can reserve the same space.
export default function EnvironmentPicker({ onChoose }) {
  const imageRefs = useRef([]);

  function choose(index) {
    const sizes = imageRefs.current.map((img) => {
      const bounds = img?.getBoundingClientRect();
      return bounds ? { width: bounds.width, height: bounds.height } : null;
    });
    onChoose(index, sizes);
  }

  return ENVIRONMENT_CARDS.map((card, index) => (
    <GalleryCard key={card.name} position={index + 1} onSelect={() => choose(index)}>
      <img
        ref={(el) => {
          imageRefs.current[index] = el;
        }}
        className="wide-img-window"
        src={asset(card.image)}
        alt={card.alt}
      />
      <ExploreBar as="span" />
      <strong className="two-step-title">{card.name}</strong>
    </GalleryCard>
  ));
}
