import { asset } from '../../lib/asset';
import RichText from '../common/RichText';

// Map of where the animal lives, with its source caption.
export default function RangeMap({ image, alt, caption }) {
  return (
    <figure className="animal-range-map">
      <img className="wide-img-window" src={asset(image)} alt={alt} />
      <RichText as="figcaption" html={caption} />
    </figure>
  );
}
