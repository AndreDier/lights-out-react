import CaptionedImage from '../common/CaptionedImage';
import ContentSection from '../common/ContentSection';
import { ExploreBar } from '../common/SectionBar';

// Explains the Bortle Scale for rating how dark the night sky is.
export default function BortleScale() {
  return (
    <ContentSection heading="The Bortle Scale">
      <CaptionedImage
        className="section-figure"
        src="img/BortleScale.jpg"
        alt="From left to right, the Bortle Scale shows classifications from dark Class 1 skies to hazy Class 9 skies."
      >
        Representation of the Bortle Scale
        <br />
        Source:{' '}
        <a href="https://commons.wikimedia.org/wiki/File:How_light_pollution_affects_the_dark_night_skies_(dark-skies)_(flipped_left-right).jpg">
          ESO/P. Horálek, M. Wallner
        </a>
        , <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via Wikimedia Commons
      </CaptionedImage>
      <ExploreBar />
      <p>
        The Bortle Scale is a nine-level classification system for rating how dark the night sky
        is. Class 1 skies are the darkest skies one can find anywhere on Earth. Class 9 skies are
        washed out above inner cities. Each class is defined by the celestial objects one can
        observe with the naked eye overhead, such as the faintest visible star. Under heavily
        light-polluted skies, even the Milky Way disappears, leaving only the brightest stars and
        planets. Class 1 dark skies, however, fill the night with stars and celestial objects,
        creating a sight most people have never seen before.
      </p>
    </ContentSection>
  );
}
