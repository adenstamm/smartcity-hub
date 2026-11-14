import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import type { CommunityEvent } from '../types';
import EventCard from '../components/EventCard';
import AnnouncementFeed from '../components/AnnouncementFeed';
import MyEvents from '../components/MyEvents';
import { today } from '../utils/date';

export default function CitizenDashboard() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  // Only events that haven't happened yet, soonest first
  const upcoming = events
    .filter((e) => e.date >= today())
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <section>
      <h1>Citizen Dashboard</h1>
      <p className="muted">Browse upcoming events, report local issues, and participate in discussions.</p>
      <AnnouncementFeed />
      <MyEvents events={events} />
      <h2>Upcoming events</h2>
      <div className="grid">
        {upcoming.map((event) => (
          <EventCard key={event.eventID} event={event} />
        ))}
      </div>
    </section>
  );
}
