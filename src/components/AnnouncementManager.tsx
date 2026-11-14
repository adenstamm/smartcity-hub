import { useState, type FormEvent } from 'react';
import { announcementService, useAnnouncements } from '../services/announcements';
import type { Announcement } from '../types';

// Admin: post and delete city-wide announcements.
export default function AnnouncementManager() {
  const announcements = useAnnouncements();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState<Announcement['priority']>('Info');

  const canPost = title.trim() !== '' && message.trim() !== '';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canPost) return;
    announcementService.post(title, message, priority);
    setTitle('');
    setMessage('');
    setPriority('Info');
  };

  return (
    <div className="card">
      <h3>Manage Announcements</h3>
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
        <div className="form-row">
          <select value={priority} onChange={(e) => setPriority(e.target.value as Announcement['priority'])}>
            <option value="Info">Info</option>
            <option value="Alert">Alert</option>
          </select>
          <button type="submit" disabled={!canPost}>Post announcement</button>
        </div>
      </form>

      {announcements.length === 0 ? (
        <p className="muted">No announcements posted.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Title</th><th>Priority</th><th>Posted</th><th></th></tr>
          </thead>
          <tbody>
            {announcements.map((a) => (
              <tr key={a.announcementID}>
                <td>{a.title}</td>
                <td><span className={a.priority === 'Alert' ? 'tag tag-alert' : 'tag'}>{a.priority}</span></td>
                <td>{a.datePosted}</td>
                <td><button className="danger" onClick={() => announcementService.remove(a.announcementID)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
