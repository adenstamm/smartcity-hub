import { announcementService, useAnnouncements } from '../services/announcements';

export default function FlaggedContent() {
  const flagged = useAnnouncements().filter((a) => a.flagged);

  return (
    <div className="card">
      <h3>Manage flagged content</h3>
      {flagged.length === 0 ? (
        <p className="muted">Nothing has been reported.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Title</th><th>Message</th><th>Posted</th><th></th></tr>
          </thead>
          <tbody>
            {flagged.map((a) => (
              <tr key={a.announcementID}>
                <td>{a.title}</td>
                <td>{a.message}</td>
                <td>{a.datePosted}</td>
                <td className="row-actions">
                  <button className="secondary" onClick={() => announcementService.dismissFlag(a.announcementID)}>Keep</button>
                  <button className="danger" onClick={() => announcementService.remove(a.announcementID)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}