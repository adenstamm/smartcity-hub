import { useEffect, useState } from 'react';
import type { SubmitEvent } from 'react';
import { createEvent } from '../services/api';
import { useServiceRequests } from '../services/serviceRequests';
import AnnouncementManager from '../components/AnnouncementManager';
import EngagementStats from '../components/EngagementStats';
import EventManager from '../components/EventManager';
import FlaggedContent from '../components/FlaggedContent';
import { clearSaved } from '../utils/storage';

const requestStatuses = ['Submitted', 'Assigned', 'In Progress', 'Resolved'];
const requestDepartments = ['Public Works', 'Utilities', 'Parks & Rec'];
const eventCategories = ['Community', 'Music', 'Tech', 'Sports', 'Social', 'Career', 'Education', 'Volunteer', 'Arts'];

const draftKey = 'smartcity-admin-event-draft';
const emptyDraft = {
  title: '',
  description: '',
  category: 'Community',
  date: '',
  location: '',
  isFree: true,
};

// load the saved draft before showing the form
function loadDraft(): typeof emptyDraft {
  try {
    const saved = sessionStorage.getItem(draftKey);
    if (saved) {
      const draft = JSON.parse(saved);
      if (
        draft &&
        typeof draft.title === 'string' &&
        typeof draft.description === 'string' &&
        eventCategories.includes(draft.category) &&
        typeof draft.date === 'string' &&
        typeof draft.location === 'string'
      ) {
        return { ...draft, isFree: typeof draft.isFree === 'boolean' ? draft.isFree : true };
      }
    }
  } catch {
    // use a blank form if we can't load the draft
  }
  return emptyDraft;
}

// clear the saved draft when the form goes back to its defaults
async function saveDraft(draft: typeof emptyDraft) {
  if (
    draft.title === '' &&
    draft.description === '' &&
    draft.category === 'Community' &&
    draft.date === '' &&
    draft.location === '' &&
    draft.isFree
  ) {
    sessionStorage.removeItem(draftKey);
  } else {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
  }
}

export default function AdminDashboard() {
  const requests = useServiceRequests();
  const [savedDraft] = useState(loadDraft);
  const [title, setTitle] = useState(savedDraft.title);
  const [description, setDescription] = useState(savedDraft.description);
  const [category, setCategory] = useState(savedDraft.category);
  const [date, setDate] = useState(savedDraft.date);
  const [location, setLocation] = useState(savedDraft.location);
  const [isFree, setIsFree] = useState(savedDraft.isFree);
  const [eventsVersion, setEventsVersion] = useState(0);
  const [message, setMessage] = useState('');
  const [storageMessage, setStorageMessage] = useState('');

  const countByStatus = (status: string) =>
    requests.filter((request) => request.status === status).length;

  const countByDepartment = (department: string) =>
    requests.filter((request) => request.category === department).length;

  useEffect(() => {
    saveDraft({ title, description, category, date, location, isFree }).then(
      () => setStorageMessage(''),
      () => setStorageMessage('Draft autosave is unavailable in this browser. Keep this page open until you submit.'),
    );
  }, [title, description, category, date, location, isFree]);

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
    if (!window.confirm('Delete all saved events, announcements, RSVPs, and service requests from this browser? This cannot be undone.')) return;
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
            {eventCategories.map((eventCategory) => (
              <option key={eventCategory} value={eventCategory}>{eventCategory}</option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input
            id="event-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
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
        <p role="alert">{storageMessage}</p>
      </form>

      <div className="stack">
        <section className="card" aria-labelledby="request-overview-heading">
          <h2 id="request-overview-heading" style={{ marginTop: 0 }}>Service request overview</h2>
          <p><strong>{requests.length}</strong> total requests</p>

          <h3>By status</h3>
          <div className="stats">
            {requestStatuses.map((status) => (
              <div key={status}>
                <span className="stat">{countByStatus(status)}</span>
                <span className="muted">{status}</span>
              </div>
            ))}
          </div>

          <h3>By department</h3>
          <div className="stats">
            {requestDepartments.map((department) => (
              <div key={department}>
                <span className="stat">{countByDepartment(department)}</span>
                <span className="muted">{department}</span>
              </div>
            ))}
          </div>
        </section>
        <EventManager version={eventsVersion} />
        <AnnouncementManager />
        <FlaggedContent />
        <EngagementStats />
      </div>

      <p className="muted reset">
        Data is saved in this browser.{' '}
        <button className="secondary" onClick={resetData}>Clear saved data</button>
      </p>

      <h2>Other admin tools</h2>
      <p className="muted">to b implemetned!</p>
      <div className="grid">
        <div className="card"><h3>Manage Flagged Content</h3><p>Review flagged posts and comments.</p></div>
      </div>
    </section>
  );
}
