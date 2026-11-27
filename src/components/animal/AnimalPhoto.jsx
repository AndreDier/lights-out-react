import CaptionedImage from '../common/CaptionedImage';
import ContentSection from '../common/ContentSection';

// Large photograph of the animal at the top of its profile.
export default function AnimalPhoto({ name, image, alt }) {
  return (
    <ContentSection label={`${name} photograph`}>
      <CaptionedImage className="animal-profile-pic" src={image} alt={alt}>
        {name}. Source: <a href="https://www.pexels.com/">Pexels.com</a>
      </CaptionedImage>
    </ContentSection>
  );
}
