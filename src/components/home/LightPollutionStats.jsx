import ContentSection from '../common/ContentSection';
import StatCard from './StatCard';

const SPACE_COM_ARTICLE =
  'https://www.space.com/astronomy/earth/light-pollution-has-brightened-earth-by-16-percent-since-2014-satellites-find';

// Opening section of the home page: how widespread light pollution is, and a
// hopeful example showing it can be reduced.
export default function LightPollutionStats() {
  return (
    <ContentSection label="Key light pollution statistics">
      <ul className="stat-list">
        <StatCard value="83%" href="https://repository.library.noaa.gov/view/noaa/15730">
          <q>83% of the world's population lives under light polluted skies.</q> <br />- Science
          Advances
        </StatCard>
        <StatCard value="49%" href="https://www.mdpi.com/2072-4292/13/16/3311">
          Research shows, 49% growth in light polluted skies from 1992-2017.
        </StatCard>
        <StatCard value="16%" href={SPACE_COM_ARTICLE}>
          <q>Artificial lights at night brightened up planet Earth by 16% between 2014 and 2022</q>
          <br />- Space.com
        </StatCard>
      </ul>
      <p className="change give-me-room glow">Change is possible.</p>
      <StatCard as="p" value="33%" href={SPACE_COM_ARTICLE}>
        Since then, <q>France has dimmed by a staggering 33% thanks to new policies.</q>
        <br />- Space.com
      </StatCard>
    </ContentSection>
  );
}
