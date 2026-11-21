import { useEffect, useState } from 'react';
import { deleteEvent, getEvents, updateEvent } from '../services/api';
import type { CommunityEvent } from '../types';

const CATEGORIES = ['Community', 'Music', 'Tech', 'Sports', 'Social', 'Career'];

type Props = {
  version: number; // goes up when a new event is created, so the list reloads
};

export default function EventManager({ version }: Props) {
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [editing, setEditing] = useState<CommunityEvent | null>(null);

  useEffect(() => {
    getEvents().then((data) => setEvents([...data]));
  }, [version]);

  const handleDelete = (event: CommunityEvent) => {
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    deleteEvent(event.eventID);
    setEvents(events.filter((e) => e.eventID !== event.eventID));
  };

  const handleSave = () => {
    if (!editing) return;
    if (!editing.title.trim() || !editing.location.trim() || !editing.date) return;
    updateEvent(editing);
    setEvents(events.map((e) => (e.eventID === editing.eventID ? editing : e)));
    setEditing(null);
  };

  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="card">
      <h3>Manage events</h3>
      <table>
        <thead>
          <tr><th>Title</th><th>Category</th><th>Date</th><th>Location</th><th>Admission</th><th></th></tr>
        </thead>
        <tbody>
          {sorted.map((e) =>
            editing && editing.eventID === e.eventID ? (
              <tr key={e.eventID}>
                <td><input value={editing.title} onChange={(ev) => setEditing({ ...editing, title: ev.target.value })} /></td>
                <td>
                  <select value={editing.category} onChange={(ev) => setEditing({ ...editing, category: ev.target.value })}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </td>
                <td><input type="date" value={editing.date} onChange={(ev) => setEditing({ ...editing, date: ev.target.value })} /></td>
                <td><input value={editing.location} onChange={(ev) => setEditing({ ...editing, location: ev.target.value })} /></td>
                <td>
                  <select
                    value={editing.isFree ? 'free' : 'paid'}
                    onChange={(ev) => setEditing({ ...editing, isFree: ev.target.value === 'free' })}
                  >
                    <option value="free">Free</option>
                    <option value="paid">Paid</option>
                  </select>
                </td>
                <td className="row-actions">
                  <button onClick={handleSave}>Save</button>
                  <button className="secondary" onClick={() => setEditing(null)}>Cancel</button>
                </td>
              </tr>
            ) : (
              <tr key={e.eventID}>
                <td>{e.title}</td>
                <td>{e.category}</td>
                <td>{e.date}</td>
                <td>{e.location}</td>
                <td>{e.isFree ? 'Free' : 'Paid'}</td>
                <td className="row-actions">
                  <button onClick={() => setEditing(e)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(e)}>Delete</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}