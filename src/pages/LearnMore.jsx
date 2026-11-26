import Layout from '../components/Layout';
import { ExploreBar, SectionBar, SubSectionBar } from '../components/SectionBar';
import { asset } from '../lib/asset';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const PRINCIPLES = [
  {
    title: '1. Useful',
    text: 'All light needs a clear purpose. Before installing or replacing a light, determine whether or not it is needed at all. Instead of light, look for alternatives. Reflective paints can reduce the need for permanently installed lighting.',
  },
  {
    title: '2. Targeted',
    text: 'Aim light only where it is needed. Any light from a fixture that is aimed at the sky is wasted and adds to the pollution. To achieve this, always use fully shielded fixtures that point downwards.',
  },
  {
    title: '3. Low Level',
    text: 'Choose the lowest brightness level required to meet your needs.',
  },
  {
    title: '4. Controlled',
    text: 'When applicable, use timers and motion sensors to ensure lights are only on when needed. This simple control saves a lot of energy and eliminates unnecessary lighting. If automated control cannot be achieved, turn all lights off each night when no longer needed.',
  },
  {
    title: '5. Warm-Colored',
    text: 'Always use lights that have a correlated color temperature (CCT) as low as possible. Try to achieve 3000K or lower. Higher CCT values contribute more to light pollution and direct harm to many animal species.',
  },
];

export default function LearnMore() {
  useDocumentTitle('Lights Out - Learn More');

  return (
    <Layout heroTitle="Learn More">
      <SectionBar />
      <section className="content-box">
        <h2 className="text-outline small-margin">What Is Artificial Light at Night?</h2>
        <SubSectionBar />
        <p>
          Artificial Light at Night (ALAN) is light from human sources. Think of streetlights,
          buildings, and vehicles. Anything that shines outdoors after dark. It is the underlying
          cause of light pollution and what researchers call skyglow. In short, this is the
          brightening of the sky.
        </p>
      </section>
      <SectionBar />

      <section className="content-box">
        <h2 className="text-outline small-margin">The Bortle Scale</h2>
        <SubSectionBar />
        <figure className="section-figure">
          <img
            className="wide-img-window"
            src={asset('img/BortleScale.jpg')}
            alt="From left to right, the Bortle Scale shows classifications from dark Class 1 skies to hazy Class 9 skies."
          />
          <figcaption>
            Representation of the Bortle Scale
            <br />
            Source:{' '}
            <a href="https://commons.wikimedia.org/wiki/File:How_light_pollution_affects_the_dark_night_skies_(dark-skies)_(flipped_left-right).jpg">
              ESO/P. Horálek, M. Wallner
            </a>
            , <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via Wikimedia
            Commons
          </figcaption>
        </figure>
        <ExploreBar />
        <p>
          The Bortle Scale is a nine-level classification system for rating how dark the night sky
          is. Class 1 skies are the darkest skies one can find anywhere on Earth. Class 9 skies are
          washed out above inner cities. Each class is defined by the celestial objects one can
          observe with the naked eye overhead, such as the faintest visible star. Under heavily
          light-polluted skies, even the Milky Way disappears, leaving only the brightest stars and
          planets. Class 1 dark skies, however, fill the night with stars and celestial objects,
          creating a sight most people have never seen before.
        </p>
      </section>
      <SectionBar />

      <section className="content-box">
        <h2 className="text-outline small-margin">The Dark Sky Movement</h2>
        <SubSectionBar />
        <div className="dsm">
          <div className="dsm-card">
            <div className="dsm-card-img">
              <figure>
                <img
                  className="wide-img-window"
                  src={asset('img/DavidCrawford.jpeg')}
                  alt="David Crawford and Tim Hunter shaking hands at a director's meeting in Tucson, AZ"
                />
                <figcaption>
                  Dave Crawford and Tim Hunter at a director’s meeting in Tucson, AZ, in 2013.
                  <br />
                  Source:{' '}
                  <a href="https://darksky.org/news/remembering-dave-crawford-founder-of-darksky-international/">
                    DarkSky.org
                  </a>
                </figcaption>
              </figure>
              <ExploreBar />
            </div>
            <div className="dsm-card-info">
              <p>
                In Tucson, Arizona, in 1988, astronomer David Crawford and physician Tim Hunter
                founded DarkSky International, laying the framework for what is known today as the
                Dark Sky Movement. The Dark Sky Movement is a campaign aimed at reducing light
                pollution and misdirected artificial light at night. It is an effort to protect the
                night as an environment and cultural resource.
              </p>
            </div>
          </div>

          <div className="dsm-card">
            <div className="dsm-card-img">
              <img
                className="img-window"
                src={asset('img/LightPolutionMap.png')}
                alt="An image displaying light pollution on a map of the world"
              />
              <ExploreBar />
            </div>
            <div className="dsm-card-info">
              <p>
                The main goal is responsible outdoor lighting. The idea is not to eliminate lighting
                but to mitigate its effects. Using better lighting fixtures and policies that direct
                light where it is needed, and away from where it isn't.
              </p>
            </div>
          </div>
        </div>
      </section>
      <SectionBar />

      <section className="content-box">
        <h2 className="text-outline small-margin">How Can you Help?</h2>
        <SubSectionBar />
        <figure className="section-figure">
          <img
            className="wide-img-window"
            src={asset('img/ResponsibleLighting.webp')}
            alt="From left to right, the 5 principles of Responsible Lighting visualized."
          />
          <figcaption>
            The 5 principles of Responsible Lighting visualized.
            <br />
            Source: <a href="https://ies.org/lda/let-there-be-night/">DarkSky.org</a>
          </figcaption>
        </figure>
        <ExploreBar />
        <div className="five-principles">
          <ol className="light-list">
            {PRINCIPLES.map((principle) => (
              <li className="light-card" key={principle.title}>
                <div>
                  <h3 className="stat-value-emphasis">{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <br />
          <a
            className="button small-font"
            href="https://darksky.org/resources/guides-and-how-tos/lighting-principles/"
          >
            More Information at DarkSky.org
          </a>
        </div>
      </section>
      <SectionBar />
    </Layout>
  );
}
