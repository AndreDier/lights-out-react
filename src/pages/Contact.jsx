import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import { SectionBar } from '../components/SectionBar';
import { auth, db } from '../lib/firebase';
import { asset } from '../lib/asset';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const EMPTY_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  useDocumentTitle('Lights Out - Contact Us');
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [dialogMessage, setDialogMessage] = useState(null);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    try {
      await auth.authStateReady();
      if (!auth.currentUser) {
        setDialogMessage('Error: User not signed in.');
        return;
      }
      // Field names/limits must match isValidContact() in firestore.rules.
      await addDoc(collection(db, 'contacts'), {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setForm(EMPTY_FORM);
      setDialogMessage('Your message has been sent successfully');
    } catch {
      setDialogMessage('Error: Please check your input and try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <Layout heroTitle="Contact Us">
      <SectionBar />
      <section className="content-box" aria-label="Contact Us Form">
        <div className="form-container">
          {/* Image sourced from Pexels.com */}
          <img
            className="form-img"
            src={asset('img/Firefly2.jpg')}
            alt="A  wandering firefly on a leaf looking over the edge."
          />

          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-name">
              <label htmlFor="name">Name:</label>
              <br />
              <input
                className="form-input"
                type="text"
                name="name"
                id="name"
                aria-label="Name"
                title="Enter your name"
                minLength={1}
                maxLength={100}
                required
                value={form.name}
                onChange={update('name')}
              />
            </div>

            <div className="contact-form-email">
              <label htmlFor="email">Email:</label>
              <br />
              <input
                className="form-input"
                type="email"
                name="email"
                id="email"
                aria-label="Email"
                title="Enter your email"
                maxLength={254}
                minLength={1}
                required
                value={form.email}
                onChange={update('email')}
              />
            </div>

            <div className="contact-form-text">
              <label htmlFor="text">Suggestions and Feedback:</label>
              <br />
              <textarea
                className="form-input"
                name="text"
                aria-label="Suggestions and Feedback"
                id="text"
                rows={6}
                maxLength={5000}
                required
                value={form.message}
                onChange={update('message')}
              />
            </div>

            <div className="contact-form-submit">
              <input
                className="button submit-button"
                type="submit"
                id="submit"
                value={sending ? 'Sending... ' : 'Submit'}
                disabled={sending}
              />
            </div>
          </form>
        </div>
      </section>
      <SectionBar />

      <Modal open={dialogMessage !== null} onClose={() => setDialogMessage(null)} label="message-sent">
        <p>{dialogMessage}</p>
        <div className="sign-in-actions">
          <button
            className="button"
            id="close-message-sent"
            type="button"
            onClick={() => setDialogMessage(null)}
          >
            Close
          </button>
        </div>
      </Modal>
    </Layout>
  );
}
