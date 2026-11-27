import { asset } from '../../lib/asset';
import CaptionedImage from '../common/CaptionedImage';
import ContentSection from '../common/ContentSection';
import DarkSkyCard from './DarkSkyCard';

// History and goal of the Dark Sky Movement, as two image cards.
export default function DarkSkyMovement() {
  return (
    <ContentSection heading="The Dark Sky Movement">
      <div className="dsm">
        <DarkSkyCard
          media={
            <CaptionedImage
              src="img/DavidCrawford.jpeg"
              alt="David Crawford and Tim Hunter shaking hands at a director's meeting in Tucson, AZ"
            >
              Dave Crawford and Tim Hunter at a director’s meeting in Tucson, AZ, in 2013.
              <br />
              Source:{' '}
              <a href="https://darksky.org/news/remembering-dave-crawford-founder-of-darksky-international/">
                DarkSky.org
              </a>
            </CaptionedImage>
          }
        >
          In Tucson, Arizona, in 1988, astronomer David Crawford and physician Tim Hunter founded
          DarkSky International, laying the framework for what is known today as the Dark Sky
          Movement. The Dark Sky Movement is a campaign aimed at reducing light pollution and
          misdirected artificial light at night. It is an effort to protect the night as an
          environment and cultural resource.
        </DarkSkyCard>

        <DarkSkyCard
          media={
            <img
              className="img-window"
              src={asset('img/LightPolutionMap.png')}
              alt="An image displaying light pollution on a map of the world"
            />
          }
        >
          The main goal is responsible outdoor lighting. The idea is not to eliminate lighting but
          to mitigate its effects. Using better lighting fixtures and policies that direct light
          where it is needed, and away from where it isn't.
        </DarkSkyCard>
      </div>
    </ContentSection>
  );
}
