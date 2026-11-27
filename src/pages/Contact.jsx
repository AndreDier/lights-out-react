import ContentSection from '../components/common/ContentSection';
import MessageDialog from '../components/common/MessageDialog';
import { SectionBar } from '../components/common/SectionBar';
import ContactForm from '../components/contact/ContactForm';
import Layout from '../components/layout/Layout';
import { useContactForm } from '../hooks/useContactForm';
import { asset } from '../lib/asset';

// Contact Us page: saves the visitor's message to Firestore and confirms
// (or reports an error) in a dialog.
export default function Contact() {
  const { form, updateField, sending, dialogMessage, submit, closeDialog } = useContactForm();

  return (
    <Layout title="Lights Out - Contact Us" heroTitle="Contact Us">
      <SectionBar />
      <ContentSection label="Contact Us Form">
        <div className="form-container">
          {/* Image sourced from Pexels.com */}
          <img
            className="form-img"
            src={asset('img/Firefly2.jpg')}
            alt="A  wandering firefly on a leaf looking over the edge."
          />
          <ContactForm form={form} updateField={updateField} sending={sending} onSubmit={submit} />
        </div>
      </ContentSection>
      <SectionBar />

      <MessageDialog
        open={dialogMessage !== null}
        onClose={closeDialog}
        label="message-sent"
        message={dialogMessage}
      >
        <button className="button" id="close-message-sent" type="button" onClick={closeDialog}>
          Close
        </button>
      </MessageDialog>
    </Layout>
  );
}
