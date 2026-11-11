import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import type { CommunityEvent } from '../types';
import EventCard from '../components/EventCard';

export default function CitizenDashboard() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);

  useEffect(() => {
    getEvents().then((data) => setEvents(data.slice(0, 3)));
  }, []);

  return (
    <section>
      <h1>Citizen Dashboard</h1>
      <p className="muted">Browse upcoming events, report local issues, and participate in discussions.</p>
      <h2>Upcoming events</h2>
      <div className="grid">
        {events.map((event) => (
          <EventCard key={event.eventID} event={event} />
        ))}
      </div>
    </section>
  );
}
