// A labelled input (or textarea, with `multiline`) in the contact form. `id` is
// also used as the field's name; any other props go straight to the input.
export default function FormField({ className, id, label, multiline = false, ...inputProps }) {
  const Input = multiline ? 'textarea' : 'input';
  return (
    <div className={className}>
      <label htmlFor={id}>{label}</label>
      <br />
      <Input className="form-input" name={id} id={id} {...inputProps} />
    </div>
  );
}
