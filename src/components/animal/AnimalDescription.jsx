import RichText from '../common/RichText';
import { SubSectionBar } from '../common/SectionBar';

// A heading, divider and paragraph within the description column.
function DescriptionSection({ heading, text }) {
  return (
    <>
      <h3>{heading}</h3>
      <SubSectionBar />
      <RichText as="p" html={text} />
    </>
  );
}

// Highlighted "Fun Fact" box at the bottom of the description column.
function FunFact({ text }) {
  return (
    <div className="animal-fun-fact">
      <p>
        <strong>Fun Fact:</strong> <RichText html={text} />
      </p>
    </div>
  );
}

// Main text column: adaptations, diet, ecosystem role and a fun fact.
export default function AnimalDescription({ endpoint }) {
  return (
    <div className="animal-description">
      <DescriptionSection heading="Key Nighttime Adaptations" text={endpoint.adaptations} />
      <DescriptionSection heading="Diet" text={endpoint.diet} />
      <DescriptionSection heading="Role in Ecosystem" text={endpoint.role} />
      <FunFact text={endpoint.funFact} />
    </div>
  );
}
