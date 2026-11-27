import { ExploreBar } from '../common/SectionBar';
import GalleryCard from './GalleryCard';
import LoadingImage from './LoadingImage';

// Step two: a card for each animal in the chosen environment (data from Firestore).
// `cardSizes` are the step-one image sizes, used to size the loading spinners.
export default function AnimalPicker({ environment, cardSizes, onChoose }) {
  return (environment.animals ?? []).map((animal, index) => (
    <GalleryCard
      key={`${environment.id}-${index}`}
      position={index + 1}
      onSelect={() => onChoose(index)}
    >
      <strong className="two-step-title">{animal.name}</strong>
      <ExploreBar as="span" />
      <LoadingImage src={animal.image} alt={animal.alt} size={cardSizes[index]} />
    </GalleryCard>
  ));
}
