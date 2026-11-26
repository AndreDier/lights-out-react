import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { asset } from '../lib/asset';
import Modal from './Modal';
import Nav from './Nav';

export const DEFAULT_HERO = {
  image: 'img/nightSkyline3.0.webp',
  // Hero image generated (and upscaled) with AI.
  alt: 'Mountainous skyline, fading into the stars at sunset.',
};

const PASSWORD_HELP = {
  signedOut: {
    label: 'Forgot Password?',
    text: "To reset your password, please visit Google's account recovery page.",
    url: 'https://accounts.google.com/signin/recovery?ec=ar_hc_7682439',
  },
  signedIn: {
    label: 'Change Password?',
    text: "To change your password, please visit Google's account password change page.",
    url: 'https://myaccount.google.com/intro/signinoptions/password',
  },
};

// Shared page shell: header (nav + hero), main content, footer and password dialog.
export default function Layout({
  title = 'Lights Out',
  heroTitle,
  heroImage = DEFAULT_HERO.image,
  heroAlt = DEFAULT_HERO.alt,
  children,
}) {
  const { user } = useAuth();
  const [passwordOpen, setPasswordOpen] = useState(false);
  const help = user ? PASSWORD_HELP.signedIn : PASSWORD_HELP.signedOut;

  return (
    <>
      <title>{title}</title>
      <header>
        <Nav />
        <div className="hero">
          <img className="hero-image" src={asset(heroImage)} alt={heroAlt} />
          <h1 className="hero-title">{heroTitle}</h1>
        </div>
      </header>

      <main>{children}</main>

      <footer>
        <p>
          &copy;2026 Andreas Diercks -{' '}
          <a href="mailto:ardierc2@go.olemiss.edu">ardierc2@go.olemiss.edu</a>
        </p>
        <button
          className="button"
          id="password"
          type="button"
          onClick={() => setPasswordOpen(true)}
        >
          {help.label}
        </button>
      </footer>

      <Modal
        open={passwordOpen}
        onClose={() => setPasswordOpen(false)}
        label="password-error-message"
      >
        <p id="password-error-message">{help.text}</p>
        <div className="sign-in-actions">
          <button
            className="sign-in-cancel"
            id="close-password-message"
            type="button"
            onClick={() => setPasswordOpen(false)}
          >
            Close
          </button>
          <button
            className="button"
            id="continue-to-google"
            type="button"
            onClick={() => window.open(help.url, '_blank', 'noopener')}
          >
            To Google Accounts
          </button>
        </div>
      </Modal>
    </>
  );
}
