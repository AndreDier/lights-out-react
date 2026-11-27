import ContentSection from '../common/ContentSection';
import RichText from '../common/RichText';

// Highlighted summary of how artificial light at night affects this animal.
export default function LightEffect({ title, description }) {
  return (
    <ContentSection label={title}>
      <div className="animal-light-effect">
        <h3 className="change glow">{title}</h3>
        <RichText as="p" html={description} />
      </div>
    </ContentSection>
  );
}
