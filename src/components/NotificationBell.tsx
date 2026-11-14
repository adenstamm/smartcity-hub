import { Link } from 'react-router-dom';
import { useAnnouncements } from '../services/announcements';

// Navbar bell: updates the moment an admin posts or deletes an announcement.
export default function NotificationBell() {
  const announcements = useAnnouncements();
  const alerts = announcements.filter((a) => a.priority === 'Alert').length;

  return (
    <Link to="/" className="bell" title={`${announcements.length} announcement(s), ${alerts} alert(s)`}>
      🔔 <span className={alerts > 0 ? 'badge badge-alert' : 'badge'}>{announcements.length}</span>
    </Link>
  );
}
