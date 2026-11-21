import { announcementService, useAnnouncements } from '../services/announcements';

// citizen announcements, alerts first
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
                    <button
            className="report"
            disabled={a.flagged}
            onClick={() => announcementService.flag(a.announcementID)}
          >
            {a.flagged ? 'Reported' : 'Report'}
          </button>
          <p>{a.message}</p>
        </div>
      ))}
    </div>
  );
}
