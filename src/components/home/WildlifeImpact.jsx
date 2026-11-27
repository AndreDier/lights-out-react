import { asset } from '../../lib/asset';
import ContentSection from '../common/ContentSection';

const IMPACTS = [
  'Sea turtle hatchlings crawl toward city lights instead of the ocean.',
  "Fireflies can't read each other's flash signals.",
  'Bats, owls, and moths lose the dark they depend on to hunt and find shelter.',
];

// Image beside a short list of example effects on wildlife.
function ImpactExamples() {
  return (
    <div className="problem-details">
      {/* Image sourced from Pexels.com */}
      <img
        className="img-window"
        src={asset('img/Loggerhead2.jpg')}
        alt="A loggerhead turtle's golden journey into the ocean."
      />
      <ul className="problem-list">
        {IMPACTS.map((impact) => (
          <li className="problem-card" key={impact}>
            {impact}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Home page section explaining why artificial light harms nocturnal animals.
export default function WildlifeImpact() {
  return (
    <ContentSection label="Wildlife impact overview">
      <p className="problem-statement">
        Nocturnal animals have evolved for true darkness, Artificial light at Night disrupts this
        evolution. From how they mate, to how they hunt and navigate. Many can't adapt fast enough.
      </p>
      <ImpactExamples />
      <p className="change-small glow">From the coast to the desert, no habitat has gone untouched.</p>
    </ContentSection>
  );
}
