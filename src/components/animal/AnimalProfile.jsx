import { SectionBar } from '../common/SectionBar';
import AnimalInfo from './AnimalInfo';
import AnimalPhoto from './AnimalPhoto';
import LightEffect from './LightEffect';

// Final step of the Environments flow: detailed page for one animal.
// `animal` is one entry of an environment's `animals` array in Firestore.
export default function AnimalProfile({ animal, environmentName, onBack }) {
  const endpoint = animal.endpoint ?? {};

  return (
    <>
      <SectionBar />
      <AnimalPhoto name={animal.name} image={animal.image} alt={animal.alt} />
      <LightEffect title={endpoint.effectTitle} description={endpoint.effectDescription} />
      <SectionBar />
      <AnimalInfo
        name={animal.name}
        endpoint={endpoint}
        environmentName={environmentName}
        onBack={onBack}
      />
      <SectionBar />
    </>
  );
}
