import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimalProfile from '../components/animal/AnimalProfile';
import { SectionBar } from '../components/common/SectionBar';
import AnimalPicker from '../components/environments/AnimalPicker';
import EnvironmentPicker from '../components/environments/EnvironmentPicker';
import SelectionGallery from '../components/environments/SelectionGallery';
import Layout from '../components/layout/Layout';
import { useErrorDialog } from '../context/ErrorDialogContext';
import { useEnvironments } from '../hooks/useEnvironments';

// The two-step flow: pick an environment, then an animal in it, then see that
// animal's profile. Environment and animal data come from Firestore.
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

  useEffect(() => {
    if (error) showError(error);
  }, [error, showError]);

  const environment = envIndex !== null ? environments?.[envIndex] : null;
  const animal = environment && animalIndex !== null ? environment.animals?.[animalIndex] : null;

  function chooseEnvironment(index, imageSizes) {
    if (!environments?.[index]) return; // data not loaded yet
    setCardSizes(imageSizes);
    setEnvIndex(index);
    setAnimalIndex(null);
  }

  function backToEnvironments() {
    setEnvIndex(null);
    setAnimalIndex(null);
  }

  // Tab title and hero banner follow the current step.
  const hero = {
    title: animal?.endpoint?.title ?? environment?.title ?? 'Lights Out - Environments',
    heroTitle: animal?.name ?? environment?.name ?? 'Environments',
    heroImage: environment?.heroImage,
    heroAlt: environment?.heroAlt,
  };

  // Final step: the chosen animal's profile.
  if (animal) {
    return (
      <Layout {...hero}>
        <AnimalProfile
          animal={animal}
          environmentName={environment.name}
          onBack={() => setAnimalIndex(null)}
        />
      </Layout>
    );
  }

  // Steps one and two: environment cards, or that environment's animal cards.
  return (
    <Layout {...hero}>
      <SectionBar />
      <SelectionGallery
        backLabel={environment ? 'Back to Environments' : 'Back to Lights Out'}
        onBack={environment ? backToEnvironments : () => navigate('/')}
      >
        {environment ? (
          <AnimalPicker environment={environment} cardSizes={cardSizes} onChoose={setAnimalIndex} />
        ) : (
          <EnvironmentPicker onChoose={chooseEnvironment} />
        )}
      </SelectionGallery>
      <SectionBar />
    </Layout>
  );
}
