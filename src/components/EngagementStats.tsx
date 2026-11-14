import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import { useRsvps } from '../services/rsvps';
import type { CommunityEvent } from '../types';

// Admin: citizen engagement, based on event RSVPs.
export default function EngagementStats() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const rsvps = useRsvps();

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  const countFor = (eventID: string) => rsvps.filter((r) => r.eventID === eventID).length;
  const byPopularity = [...events].sort((a, b) => countFor(b.eventID) - countFor(a.eventID));

  const categoryTotals = new Map<string, number>();
  events.forEach((e) => categoryTotals.set(e.category, (categoryTotals.get(e.category) ?? 0) + countFor(e.eventID)));
  const topCategory = [...categoryTotals.entries()].sort((a, b) => b[1] - a[1])[0];

  const uniqueCitizens = new Set(rsvps.map((r) => r.citizenID)).size;

  return (
    <div className="card">
      <h3>Citizen Engagement</h3>
      <div className="stats">
        <div><span className="stat">{rsvps.length}</span><span className="muted">total RSVPs</span></div>
        <div><span className="stat">{uniqueCitizens}</span><span className="muted">citizens participating</span></div>
        <div><span className="stat">{topCategory && topCategory[1] > 0 ? topCategory[0] : '—'}</span><span className="muted">most popular category</span></div>
      </div>
      <table>
        <thead>
          <tr><th>Event</th><th>Category</th><th>Date</th><th>RSVPs</th></tr>
        </thead>
        <tbody>
          {byPopularity.map((e) => (
            <tr key={e.eventID}>
              <td>{e.title}</td>
              <td>{e.category}</td>
              <td>{e.date}</td>
              <td>{countFor(e.eventID)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
