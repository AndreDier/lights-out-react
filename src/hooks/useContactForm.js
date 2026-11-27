import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

const EMPTY_FORM = { name: '', email: '', message: '' };

// State and submit logic for the Contact Us form.
// - `form` holds the controlled input values; `updateField('name')` returns an onChange handler.
// - `sending` is true while the message is being saved (drives the "Sending..." button).
// - `dialogMessage` is the success or error text to show; null when no dialog is open.
export function useContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [dialogMessage, setDialogMessage] = useState(null);

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
  };

  async function submit(event) {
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

  const closeDialog = () => setDialogMessage(null);

  return { form, updateField, sending, dialogMessage, submit, closeDialog };
}
