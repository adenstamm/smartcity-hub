import { useAnnouncements } from '../services/announcements';

// Citizen: city announcements, alerts first.
export default function AnnouncementFeed() {
  const announcements = useAnnouncements();
  if (announcements.length === 0) return null;

  return (
    <div className="announcements">
      <h2>City announcements</h2>
      {announcements.map((a) => (
        <div key={a.announcementID} className={a.priority === 'Alert' ? 'announcement alert' : 'announcement'}>
          <strong>{a.priority === 'Alert' ? '⚠️ ' : ''}{a.title}</strong>
          <span className="muted"> · {a.datePosted}</span>
          <p>{a.message}</p>
        </div>
      ))}
    </div>
  );
}
