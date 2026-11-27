import RichText from '../common/RichText';
import { SubSectionBar } from '../common/SectionBar';

// Label shown for each field of `endpoint.quickFacts` in Firestore, in display order.
const FACT_FIELDS = [
  { key: 'size', label: 'Size' },
  { key: 'weight', label: 'Weight' },
  { key: 'lifespan', label: 'Lifespan' },
  { key: 'conservationStatus', label: 'Conservation Status' },
  { key: 'range', label: 'Range' },
];

// One "Label: value" line in the Quick Facts list.
function FactItem({ label, value }) {
  return (
    <li>
      <strong>{label}:</strong> <RichText html={value} />
    </li>
  );
}

// "Quick Facts" box: size, weight, lifespan, conservation status and range.
export default function QuickFacts({ facts }) {
  const values = facts ?? {};
  return (
    // The outer <div> is the grid cell in .animal-info; the inner box sits inside it.
    <div>
      <div className="animal-quick-facts">
        <h3>Quick Facts</h3>
        <SubSectionBar />
        <ul>
          {FACT_FIELDS.map(({ key, label }) => (
            <FactItem key={key} label={label} value={values[key]} />
          ))}
        </ul>
      </div>
    </div>
  );
}
