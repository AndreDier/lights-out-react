import { LIGHTING_PRINCIPLES } from '../../data/lightingPrinciples';
import CaptionedImage from '../common/CaptionedImage';
import ContentSection from '../common/ContentSection';
import { ExploreBar } from '../common/SectionBar';
import PrincipleCard from './PrincipleCard';

// "How Can you Help?": the five principles of responsible outdoor lighting.
export default function ResponsibleLighting() {
  return (
    <ContentSection heading="How Can you Help?">
      <CaptionedImage
        className="section-figure"
        src="img/ResponsibleLighting.webp"
        alt="From left to right, the 5 principles of Responsible Lighting visualized."
      >
        The 5 principles of Responsible Lighting visualized.
        <br />
        Source: <a href="https://ies.org/lda/let-there-be-night/">DarkSky.org</a>
      </CaptionedImage>
      <ExploreBar />
      <div className="five-principles">
        <ol className="light-list">
          {LIGHTING_PRINCIPLES.map((principle) => (
            <PrincipleCard key={principle.title} title={principle.title} text={principle.text} />
          ))}
        </ol>
        <br />
        <a
          className="button small-font"
          href="https://darksky.org/resources/guides-and-how-tos/lighting-principles/"
        >
          More Information at DarkSky.org
        </a>
      </div>
    </ContentSection>
  );
}
