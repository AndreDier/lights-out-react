import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import { ExploreBar, SectionBar, SubSectionBar } from '../components/SectionBar';
import { useAuth } from '../context/AuthContext';
import { useErrorDialog } from '../context/ErrorDialogContext';
import { asset } from '../lib/asset';
import { isPopupDismissed, signInWithGoogle } from '../lib/firebase';
import { useDocumentTitle } from '../lib/useDocumentTitle';

// All explore card images are sourced from Pexels.
const EXPLORE_CARDS = [
  {
    image: 'img/Raccoon2.jpg',
    alt: 'A raccoon peeking from a hole in a log, sleepy-eyed.',
    text: 'Pick an environment and dive in to learn about the creatures that are affected.',
    to: '/environments',
    label: 'Meet the Animals',
  },
  {
    image: 'img/LunaMoth2.jpg',
    alt: 'A Luna moth on a branch in a bright green setting.',
    text: 'See how light pollution is measured and what you can do about it.',
    to: '/learn-more',
    label: 'Learn the Basics',
  },
  {
    image: 'img/GreatHornedOwl2.jpg',
    alt: 'A great horned owl perched on a palm frond.',
    text: 'Suggest a species to add to the lists or contact us.',
    to: '/contact',
    label: 'Get Involved',
  },
];

export default function Home() {
  useDocumentTitle('Project 5 - Lights Out');
  const { user, ready } = useAuth();
  const showError = useErrorDialog();
  const navigate = useNavigate();

  // Card the visitor tried to open while signed out (drives the sign-in dialog).
  const [pending, setPending] = useState(null);

  function openCard(event, card) {
    event.preventDefault();
    if (!ready) return; // auth state not known yet
    if (user) navigate(card.to);
    else setPending(card);
  }

  async function continueWithGoogle() {
    const destination = pending?.to;
    setPending(null);
    if (!destination) return;
    try {
      await signInWithGoogle();
      navigate(destination);
    } catch (error) {
      if (!isPopupDismissed(error)) showError(error.message);
    }
  }

  return (
    <Layout heroTitle="Lights Out">
      <SectionBar />
      <section className="content-box" aria-label="Key light pollution statistics">
        <ul className="stat-list">
          <li className="stat-card">
            <span className="stat-value-emphasis">83%</span>
            <a className="silent-link" href="https://repository.library.noaa.gov/view/noaa/15730">
              <q>83% of the world's population lives under light polluted skies.</q> <br />-
              Science Advances
            </a>
          </li>
          <li className="stat-card">
            <span className="stat-value-emphasis">49%</span>
            <a className="silent-link" href="https://www.mdpi.com/2072-4292/13/16/3311">
              Research shows, 49% growth in light polluted skies from 1992-2017.
            </a>
          </li>
          <li className="stat-card">
            <span className="stat-value-emphasis">16%</span>
            <a
              className="silent-link"
              href="https://www.space.com/astronomy/earth/light-pollution-has-brightened-earth-by-16-percent-since-2014-satellites-find"
            >
              <q>Artificial lights at night brightened up planet Earth by 16% between 2014 and 2022</q>
              <br />- Space.com
            </a>
          </li>
        </ul>
        <p className="change give-me-room glow">Change is possible.</p>
        <p className="stat-card">
          <span className="stat-value-emphasis">33%</span>
          <a
            className="silent-link"
            href="https://www.space.com/astronomy/earth/light-pollution-has-brightened-earth-by-16-percent-since-2014-satellites-find"
          >
            Since then, <q>France has dimmed by a staggering 33% thanks to new policies.</q>
            <br />- Space.com
          </a>
        </p>
      </section>

      <SectionBar />

      <section className="content-box" aria-label="Wildlife impact overview">
        <p className="problem-statement">
          Nocturnal animals have evolved for true darkness, Artificial light at Night disrupts this
          evolution. From how they mate, to how they hunt and navigate. Many can't adapt fast
          enough.
        </p>
        <div className="problem-details">
          {/* Image sourced from Pexels.com */}
          <img
            className="img-window"
            src={asset('img/Loggerhead2.jpg')}
            alt="A loggerhead turtle's golden journey into the ocean."
          />
          <ul className="problem-list">
            <li className="problem-card">
              Sea turtle hatchlings crawl toward city lights instead of the ocean.
            </li>
            <li className="problem-card">Fireflies can't read each other's flash signals.</li>
            <li className="problem-card">
              Bats, owls, and moths lose the dark they depend on to hunt and find shelter.
            </li>
          </ul>
        </div>
        <p className="change-small glow">
          From the coast to the desert, no habitat has gone untouched.
        </p>
      </section>

      <SectionBar />

      <section className="content-box">
        <h2 className="text-outline small-margin">Why Lights Out?</h2>
        <SubSectionBar />
        <p>
          Most resources about Artificial Light at Night (ALAN) and light pollution focus on how
          they affect astronomy. Lights Out shows who they hurt. Explore animals by habitat to see
          how ALAN affects each one and learn how you can help.
        </p>
      </section>

      <section className="content-box" aria-label="Explore Lights Out resources">
        <div className="explore">
          {EXPLORE_CARDS.map((card) => (
            <div className="explore-card" key={card.to}>
              <div className="explore-card-img">
                <img className="explore-img-window" src={asset(card.image)} alt={card.alt} />
                <ExploreBar />
              </div>
              <div className="explore-card-info">
                <p>{card.text}</p>
              </div>
              <div className="explore-card-button">
                <a
                  href={`#${card.to}`}
                  className="silent-link button"
                  onClick={(event) => openCard(event, card)}
                >
                  {card.label}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <SectionBar />

      <Modal open={pending !== null} onClose={() => setPending(null)} label="sign-in-to-continue">
        <p id="sign-in-message">You need to sign in to {pending?.label}</p>
        <div className="sign-in-actions">
          <button
            className="sign-in-cancel"
            id="cancel-sign-in"
            type="button"
            onClick={() => setPending(null)}
          >
            Cancel
          </button>
          <button
            className="button"
            id="continue-with-google"
            type="button"
            onClick={continueWithGoogle}
          >
            Login with Google
          </button>
        </div>
      </Modal>
    </Layout>
  );
}
