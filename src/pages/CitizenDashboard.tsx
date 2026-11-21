import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import { serviceRequestService, useServiceRequests } from '../services/serviceRequests';
import { CURRENT_CITIZEN_ID } from '../services/rsvps';
import type { CommunityEvent } from '../types';
import type { SubmitEvent } from 'react';
import EventCard from '../components/EventCard';
import AnnouncementFeed from '../components/AnnouncementFeed';
import MyEvents from '../components/MyEvents';
import { today } from '../utils/date';

const requestStatuses = ['Submitted', 'Assigned', 'In Progress', 'Resolved'];

export default function CitizenDashboard() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Public Works');
  const [message, setMessage] = useState('');
  const requests = useServiceRequests();
  const myRequests = requests.filter((request) => request.citizenID === CURRENT_CITIZEN_ID);

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  // Only events that haven't happened yet
  // soonest r first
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

    try {
      const request = serviceRequestService.submit(trimmedDescription, category);
      setDescription('');
      setCategory('Public Works');
      setMessage(`Request ${request.requestID} submitted successfully.`);
    } catch {
      setMessage('Could not save your request. Your text has been kept. Please try again.');
    }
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
      <h2>My service requests</h2>
      {myRequests.length === 0 ? (
        <p className="muted">You haven't submitted any service requests yet.</p>
      ) : (
        <div className="grid">
          {myRequests.map((request) => {
            const currentStep = requestStatuses.indexOf(request.status);
            const history = request.history ?? [];

            return (
              <article className="card" key={request.requestID}>
                <h3>{request.requestID}</h3>
                <span className="tag">{request.status}</span>
                <p>{request.description}</p>
                <p className="muted">
                  {request.category} · Submitted {request.dateSubmitted}
                </p>
                <p>
                  <strong>Assigned to:</strong>{' '}
                  {request.assignedTo || (request.status === 'Submitted' ? 'Not assigned yet' : 'Not recorded')}
                </p>

                <h4 style={{ marginBottom: 8 }}>Progress</h4>
                {currentStep >= 0 ? (
                  <>
                    <progress
                      value={currentStep + 1}
                      max={requestStatuses.length}
                      aria-label={`Progress for ${request.requestID}`}
                      aria-valuetext={`Step ${currentStep + 1} of ${requestStatuses.length}: ${request.status}`}
                      style={{ width: '100%', accentColor: '#1e3a5f' }}
                    />
                    <ol style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
                      {requestStatuses.map((status, index) => (
                        <li
                          key={status}
                          aria-current={index === currentStep ? 'step' : undefined}
                          className={index > currentStep ? 'muted' : undefined}
                          style={{ fontWeight: index === currentStep ? 700 : 400 }}
                        >
                          {status}
                          {index < currentStep && ' — completed'}
                          {index === currentStep && ' — current'}
                        </li>
                      ))}
                    </ol>
                  </>
                ) : (
                  <p className="muted">Progress unavailable for this status.</p>
                )}

                <h4 style={{ marginBottom: 8 }}>Status history</h4>
                {history.length === 0 ? (
                  <p className="muted">No status history available.</p>
                ) : (
                  <ul style={{ paddingLeft: '1.5rem' }}>
                    {history.map((entry, index) => (
                      <li key={`${entry.changedAt}-${index}`} style={{ marginBottom: 8 }}>
                        <strong>{entry.status}</strong>
                        <br />
                        <time className="muted" dateTime={entry.changedAt}>
                          {new Date(entry.changedAt).toLocaleString()}
                        </time>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
