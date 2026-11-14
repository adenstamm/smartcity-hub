import { NavLink } from 'react-router-dom';
import NotificationBell from './NotificationBell';

const links = [
  { to: '/', label: 'Citizen' },
  { to: '/events', label: 'Event Search' },
  { to: '/admin', label: 'Admin' },
  { to: '/manager', label: 'Dept Manager' },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="brand">SmartCity Hub</span>
      <div className="nav-links">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end>
            {link.label}
          </NavLink>
        ))}
        <NotificationBell />
      </div>
    </nav>
  );
}
