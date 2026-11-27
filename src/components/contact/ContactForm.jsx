import FormField from './FormField';

// The Contact Us form. All state lives in the useContactForm hook; this
// component only renders the fields. Length limits match firestore.rules.
export default function ContactForm({ form, updateField, sending, onSubmit }) {
  return (
    <form id="contact-form" className="contact-form" onSubmit={onSubmit}>
      <FormField
        className="contact-form-name"
        id="name"
        label="Name:"
        type="text"
        aria-label="Name"
        title="Enter your name"
        minLength={1}
        maxLength={100}
        required
        value={form.name}
        onChange={updateField('name')}
      />
      <FormField
        className="contact-form-email"
        id="email"
        label="Email:"
        type="email"
        aria-label="Email"
        title="Enter your email"
        minLength={1}
        maxLength={254}
        required
        value={form.email}
        onChange={updateField('email')}
      />
      <FormField
        className="contact-form-text"
        id="text"
        label="Suggestions and Feedback:"
        multiline
        aria-label="Suggestions and Feedback"
        rows={6}
        maxLength={5000}
        required
        value={form.message}
        onChange={updateField('message')}
      />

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
  );
}
