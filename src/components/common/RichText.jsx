// Renders a text field from Firestore that may contain markup (e.g. links in
// captions). These fields were originally injected with innerHTML. The
// `environments` collection is read-only for clients (see firestore.rules), so
// the content is trusted.
export default function RichText({ as: Tag = 'span', html }) {
  return <Tag dangerouslySetInnerHTML={{ __html: html ?? '' }} />;
}
