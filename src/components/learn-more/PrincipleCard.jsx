// One numbered principle of responsible lighting.
export default function PrincipleCard({ title, text }) {
  return (
    <li className="light-card">
      <div>
        <h3 className="stat-value-emphasis">{title}</h3>
        <p>{text}</p>
      </div>
    </li>
  );
}
