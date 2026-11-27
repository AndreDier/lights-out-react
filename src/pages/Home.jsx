import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SignInPromptDialog from '../components/auth/SignInPromptDialog';
import { SectionBar } from '../components/common/SectionBar';
import ExploreCards from '../components/home/ExploreCards';
import LightPollutionStats from '../components/home/LightPollutionStats';
import WhyLightsOut from '../components/home/WhyLightsOut';
import WildlifeImpact from '../components/home/WildlifeImpact';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';
import { useGoogleSignIn } from '../hooks/useAuthActions';

// Landing page, open to everyone. Its explore cards lead to the members-only
// pages; signed-out visitors are asked to sign in first.
export default function Home() {
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const signIn = useGoogleSignIn();

  // Card the visitor tried to open while signed out (drives the sign-in dialog).
  const [pendingCard, setPendingCard] = useState(null);

  function openCard(event, card) {
    event.preventDefault();
    if (!ready) return; // auth state not known yet
    if (user) navigate(card.to);
    else setPendingCard(card);
  }

  // Sign in, then continue to the page the visitor originally picked.
  function signInAndContinue() {
    const destination = pendingCard?.to;
    setPendingCard(null);
    if (destination) signIn(destination);
  }

  return (
    <Layout title="Lights Out" heroTitle="Lights Out">
      <SectionBar />
      <LightPollutionStats />
      <SectionBar />
      <WildlifeImpact />
      <SectionBar />
      <WhyLightsOut />
      <ExploreCards onOpen={openCard} />
      <SectionBar />

      <SignInPromptDialog
        open={pendingCard !== null}
        pageLabel={pendingCard?.label}
        onCancel={() => setPendingCard(null)}
        onSignIn={signInAndContinue}
      />
    </Layout>
  );
}
