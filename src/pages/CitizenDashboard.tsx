import { useEffect, useState } from 'react';
import { createServiceRequest, getEvents } from '../services/api';
import type { CommunityEvent } from '../types';
import type { SubmitEvent } from 'react';
import EventCard from '../components/EventCard';
import AnnouncementFeed from '../components/AnnouncementFeed';
import MyEvents from '../components/MyEvents';
import { today } from '../utils/date';

export default function CitizenDashboard() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Public Works');
  const [message, setMessage] = useState('');

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  // Only events that haven't happened yet, soonest first
  const upcoming = events
    .filter((e) => e.date >= today())
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedDescription = description.trim();

    if (trimmedDescription.length === 0) {
      setMessage('Please enter a description of the issue.');
      return;
    }

    createServiceRequest(trimmedDescription, category);
    setDescription('');
    setCategory('Public Works');
    setMessage('Request submitted successfully.');
  };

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
      <h2>Report an issue</h2>
      <form className="card dashboard-form" onSubmit={handleSubmit}>
        <label>
          Description
          <textarea
            id="description"
            rows={5}
            placeholder="Describe the issue and where it is."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          ></textarea>
        </label>
        <label>
          Category
          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Public Works">Public Works</option>
            <option value="Utilities">Utilities</option>
            <option value="Parks & Rec">Parks & Rec</option>
          </select>
        </label>
        <button type="submit">Submit request</button>
        <p role="status">{message}</p>
      </form>
    </section>
  );
}
