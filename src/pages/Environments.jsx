import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimalProfile from '../components/AnimalProfile';
import Layout, { DEFAULT_HERO } from '../components/Layout';
import { SectionBar } from '../components/SectionBar';
import { useErrorDialog } from '../context/ErrorDialogContext';
import { asset } from '../lib/asset';
import { useEnvironments } from '../lib/useEnvironments';
import { useDocumentTitle } from '../lib/useDocumentTitle';

// Step-one cards. Their order must match the order of the documents in the
// Firestore `environments` collection (card N opens environments[N]).
// All images in this section are sourced from pexels.com.
const ENVIRONMENT_CARDS = [
  {
    name: 'Urban',
    image: 'img/Raccoon.jpg',
    alt: 'A raccoon in an urban environment, attention fixed on something off camera.',
  },
  {
    name: 'Desert',
    image: 'img/FennecFox.jpg',
    alt: 'A fennec fox in the desert with city lights flooding the distant horizons.',
  },
  {
    name: 'Forest',
    image: 'img/GreatHornedOwl.jpg',
    alt: 'An owl in the trees staring down at the viewer.',
  },
  {
    name: 'Coastal',
    image: 'img/SeaTurtle.jpg',
    alt: 'A loggerhead sea turtle traveling from the right side of the screen to the left in golden sand.',
  },
];

// Animal card image: shows a spinner (sized like the image it replaces) until loaded.
function LoadingImage({ src, alt, size }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        <span
          className="two-step-loading-spinner"
          aria-hidden="true"
          style={size ? { width: `${size.width}px`, height: `${size.height}px` } : undefined}
        />
      )}
      <img
        className="wide-img-window"
        src={asset(src)}
        alt={alt}
        onLoad={() => setLoaded(true)}
        style={loaded ? undefined : { display: 'none' }}
      />
    </>
  );
}

export default function Environments() {
  const navigate = useNavigate();
  const showError = useErrorDialog();
  const { environments, error } = useEnvironments();

  // null = choosing an environment; number = index into `environments`.
  const [envIndex, setEnvIndex] = useState(null);
  // null = choosing an animal; number = index into environment.animals.
  const [animalIndex, setAnimalIndex] = useState(null);
  // Size of each environment card image, captured so spinners keep the layout steady.
  const [cardSizes, setCardSizes] = useState([]);
  const imageRefs = useRef([]);

  useEffect(() => {
    if (error) showError(error);
  }, [error, showError]);

  const environment = envIndex !== null ? environments?.[envIndex] : null;
  const animal = environment && animalIndex !== null ? environment.animals?.[animalIndex] : null;

  useDocumentTitle(
    animal?.endpoint?.title ?? environment?.title ?? 'Lights Out - Environments',
  );

  function chooseEnvironment(index) {
    if (!environments?.[index]) return; // data not loaded yet
    setCardSizes(
      imageRefs.current.map((img) => {
        const bounds = img?.getBoundingClientRect();
        return bounds ? { width: bounds.width, height: bounds.height } : null;
      }),
    );
    setEnvIndex(index);
    setAnimalIndex(null);
  }

  function backToEnvironments() {
    setEnvIndex(null);
    setAnimalIndex(null);
  }

  const hero = {
    heroTitle: animal?.name ?? environment?.name ?? 'Environments',
    heroImage: environment?.heroImage ?? DEFAULT_HERO.image,
    heroAlt: environment?.heroAlt ?? DEFAULT_HERO.alt,
  };

  // Step two: animal detail page.
  if (animal) {
    return (
      <Layout {...hero}>
        <AnimalProfile
          animal={animal}
          environment={environment}
          onBack={() => setAnimalIndex(null)}
        />
      </Layout>
    );
  }

  // Step one: environment cards, or that environment's animal cards.
  return (
    <Layout {...hero}>
      <SectionBar />
      <section className="content-box" aria-label="Environment selection gallery">
        <figure className="section-figure">
          <div className="two-step">
            <div className="two-step-list">
              {environment
                ? (environment.animals ?? []).map((item, index) => (
                    <div className="two-step-card" key={`${environment.id}-${index}`}>
                      <button id={`card${index + 1}`} type="button" onClick={() => setAnimalIndex(index)}>
                        <strong className="two-step-title">{item.name}</strong>
                        <span className="explore-bar" aria-hidden="true"></span>
                        <LoadingImage src={item.image} alt={item.alt} size={cardSizes[index]} />
                      </button>
                    </div>
                  ))
                : ENVIRONMENT_CARDS.map((card, index) => (
                    <div className="two-step-card" key={card.name}>
                      <button id={`card${index + 1}`} type="button" onClick={() => chooseEnvironment(index)}>
                        <img
                          ref={(el) => {
                            imageRefs.current[index] = el;
                          }}
                          className="wide-img-window"
                          src={asset(card.image)}
                          alt={card.alt}
                        />
                        <span className="explore-bar" aria-hidden="true"></span>
                        <strong className="two-step-title">{card.name}</strong>
                      </button>
                    </div>
                  ))}
            </div>
          </div>
          <figcaption className="figure-image-source">
            Above Images cited on their respective pages.
          </figcaption>
        </figure>

        <button
          className="button back-button"
          id="twoStep-back"
          type="button"
          onClick={environment ? backToEnvironments : () => navigate('/')}
        >
          {environment ? 'Back to Environments' : 'Back to Lights Out'}
        </button>
      </section>
      <SectionBar />
    </Layout>
  );
}
