import ContentSection from '../common/ContentSection';
import AnimalDescription from './AnimalDescription';
import QuickFacts from './QuickFacts';
import RangeMap from './RangeMap';

// Detail section of the profile. On wide screens .animal-info is a grid with
// three cells: Quick Facts, the description column and the range map.
export default function AnimalInfo({ name, endpoint, environmentName, onBack }) {
  return (
    <ContentSection label={`${name} information`}>
      <div className="animal-info">
        <QuickFacts facts={endpoint.quickFacts} />
        <AnimalDescription endpoint={endpoint} />
        <RangeMap
          image={endpoint.rangeMap}
          alt={endpoint.rangeMapAlt}
          caption={endpoint.rangeMapCaption}
        />
      </div>
      <br />
      <button className="button" id="animal-back" type="button" onClick={onBack}>
        Back to {environmentName}
      </button>
    </ContentSection>
  );
}
