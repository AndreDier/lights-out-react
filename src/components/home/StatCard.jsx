// A big highlighted number with its supporting quote, linked to the source.
// Renders as a list item by default; pass as="p" for a stand-alone card.
export default function StatCard({ as: Tag = 'li', value, href, children }) {
  return (
    <Tag className="stat-card">
      <span className="stat-value-emphasis">{value}</span>
      <a className="silent-link" href={href}>
        {children}
      </a>
    </Tag>
  );
}
