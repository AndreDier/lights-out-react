import { SectionBar } from '../components/common/SectionBar';
import Layout from '../components/layout/Layout';
import BortleScale from '../components/learn-more/BortleScale';
import DarkSkyMovement from '../components/learn-more/DarkSkyMovement';
import ResponsibleLighting from '../components/learn-more/ResponsibleLighting';
import WhatIsAlan from '../components/learn-more/WhatIsAlan';

// Background reading on light pollution and how to reduce it.
export default function LearnMore() {
  return (
    <Layout title="Lights Out - Learn More" heroTitle="Learn More">
      <SectionBar />
      <WhatIsAlan />
      <SectionBar />
      <BortleScale />
      <SectionBar />
      <DarkSkyMovement />
      <SectionBar />
      <ResponsibleLighting />
      <SectionBar />
    </Layout>
  );
}
