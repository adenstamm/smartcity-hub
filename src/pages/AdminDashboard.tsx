import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { createEvent } from '../services/api';
import AnnouncementManager from '../components/AnnouncementManager';
import EngagementStats from '../components/EngagementStats';
import EventManager from '../components/EventManager';
import FlaggedContent from '../components/FlaggedContent';
import { clearSaved } from '../utils/storage';


export default function AdminDashboard() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Community');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [isFree, setIsFree] = useState(true);
  const [message, setMessage] = useState('');
  const [eventsVersion, setEventsVersion] = useState(0);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const trimmedLocation = location.trim();

    if (
      trimmedTitle.length === 0 ||
      trimmedDescription.length === 0 ||
      trimmedLocation.length === 0 ||
      date.length === 0
    ) {
      setMessage('Please enter a title, description, date, and location.');
      return;
    }

    createEvent(trimmedTitle, trimmedDescription, category, date, trimmedLocation, isFree);
    setEventsVersion((v) => v + 1);
    setTitle('');
    setDescription('');
    setCategory('Community');
    setDate('');
    setLocation('');
    setIsFree(true);
    setMessage('Event created successfully. View it on the Event Search page.');
  };
  const resetData = () => {
    if (!window.confirm('Reset events, announcements, and RSVPs back to the sample data?')) return;
    clearSaved();
    window.location.reload();
  };
  return (
    <section>
      <h1>City Admin Dashboard</h1>
      <h2>Create a community event</h2>
      <form className="card dashboard-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            id="event-title"
            type="text"
            placeholder="e.g. Community garden cleanup"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label>
          Description
          <textarea
            id="event-description"
            rows={5}
            placeholder="What is this event? what should we know?"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          ></textarea>
        </label>
                <label>
          Category
          <select
            id="event-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Community">Community</option>
            <option value="Music">Music</option>
            <option value="Tech">Tech</option>
            <option value="Sports">Sports</option>
            <option value="Social">Social</option>
            <option value="Career">Career</option>
          </select>
        </label>
        <label>
          Admission
          <select
            id="event-admission"
            value={isFree ? 'free' : 'paid'}
            onChange={(event) => setIsFree(event.target.value === 'free')}
          >
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </label>
        <label>
          Location
          <input
            id="event-location"
            type="text"
            placeholder="e.g. Riverside Park"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />
        </label>
        <button type="submit">Create event</button>
        <p role="status">{message}</p>
      </form>

      <div className="stack">
        <EventManager version={eventsVersion} />
        <AnnouncementManager />
        <FlaggedContent />
        <EngagementStats />
      </div>
      
      <p className="muted reset">
        Demo data is saved in this browser.{' '}
        <button className="secondary" onClick={resetData}>Reset sample data</button>
      </p>

      <h2>Other admin tools</h2>
      <p className="muted">to b implemetned!</p>
      <div className="grid">
        <div className="card"><h3>Manage Flagged Content</h3><p>Review flagged posts and comments.</p></div>
      </div>
    </section>
  );
}
