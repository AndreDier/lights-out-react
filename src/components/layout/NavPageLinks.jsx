import { NavLink } from 'react-router-dom';

const PAGE_LINKS = [
  { to: '/environments', label: 'Environments' },
  { to: '/learn-more', label: 'Learn More' },
  { to: '/contact', label: 'Contact Us' },
];

// Links to the members-only pages. NavLink marks the current page with aria-current="page".
export default function NavPageLinks() {
  return PAGE_LINKS.map((link) => (
    <NavLink key={link.to} className="nav-link auth" to={link.to}>
      {link.label}
    </NavLink>
  ));
}
