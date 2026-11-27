import { asset } from '../../lib/asset';

// Image used when a page (or environment) doesn't supply its own.
// Hero image generated (and upscaled) with AI.
const DEFAULT_HERO = {
  image: 'img/nightSkyline3.0.webp',
  alt: 'Mountainous skyline, fading into the stars at sunset.',
};

// Full-width banner image with the page title over it.
export default function Hero({ title, image, alt }) {
  return (
    <div className="hero">
      <img
        className="hero-image"
        src={asset(image ?? DEFAULT_HERO.image)}
        alt={alt ?? DEFAULT_HERO.alt}
      />
      <h1 className="hero-title">{title}</h1>
    </div>
  );
}
