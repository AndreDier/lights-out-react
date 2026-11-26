import { asset } from '../lib/asset';
import { SectionBar, SubSectionBar } from './SectionBar';

// Text fields from Firestore were originally injected with innerHTML and may contain
// markup (e.g. links in captions). The `environments` collection is read-only for
// clients (see firestore.rules), so the content is trusted.
function Html({ as: Tag = 'span', html }) {
  return <Tag dangerouslySetInnerHTML={{ __html: html ?? '' }} />;
}

// Final step of the Environments flow: detailed page for one animal.
export default function AnimalProfile({ animal, environment, onBack }) {
  const endpoint = animal.endpoint ?? {};
  const facts = endpoint.quickFacts ?? {};

  return (
    <>
      <SectionBar />
      <section className="content-box" aria-label={`${animal.name} photograph`}>
        <figure className="animal-profile-pic">
          <img className="wide-img-window" src={asset(animal.image)} alt={animal.alt} />
          <figcaption>
            {animal.name}. Source: <a href="https://www.pexels.com/">Pexels.com</a>
          </figcaption>
        </figure>
      </section>

      <section className="content-box" aria-label={endpoint.effectTitle}>
        <div className="animal-light-effect">
          <h3 className="change glow">{endpoint.effectTitle}</h3>
          <Html as="p" html={endpoint.effectDescription} />
        </div>
      </section>
      <SectionBar />

      <section className="content-box" aria-label={`${animal.name} information`}>
        <div className="animal-info">
          <div>
            <div className="animal-quick-facts">
              <h3>Quick Facts</h3>
              <SubSectionBar />
              <ul>
                <li>
                  <strong>Size:</strong> <Html html={facts.size} />
                </li>
                <li>
                  <strong>Weight:</strong> <Html html={facts.weight} />
                </li>
                <li>
                  <strong>Lifespan:</strong> <Html html={facts.lifespan} />
                </li>
                <li>
                  <strong>Conservation Status:</strong> <Html html={facts.conservationStatus} />
                </li>
                <li>
                  <strong>Range:</strong> <Html html={facts.range} />
                </li>
              </ul>
            </div>
          </div>
          <div className="animal-description">
            <h3>Key Nighttime Adaptations</h3>
            <SubSectionBar />
            <Html as="p" html={endpoint.adaptations} />
            <h3>Diet</h3>
            <SubSectionBar />
            <Html as="p" html={endpoint.diet} />
            <h3>Role in Ecosystem</h3>
            <SubSectionBar />
            <Html as="p" html={endpoint.role} />
            <div className="animal-fun-fact">
              <p>
                <strong>Fun Fact:</strong> <Html html={endpoint.funFact} />
              </p>
            </div>
          </div>
          <figure className="animal-range-map">
            <img
              className="wide-img-window"
              src={asset(endpoint.rangeMap)}
              alt={endpoint.rangeMapAlt}
            />
            <Html as="figcaption" html={endpoint.rangeMapCaption} />
          </figure>
        </div>
        <br />
        <button className="button" id="animal-back" type="button" onClick={onBack}>
          Back to {environment.name}
        </button>
      </section>
      <SectionBar />
    </>
  );
}
