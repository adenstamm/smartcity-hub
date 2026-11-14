import type { CommunityEvent } from '../types';
import { CURRENT_CITIZEN_ID, useRsvps } from '../services/rsvps';
import { today } from '../utils/date';

type Props = {
  events: CommunityEvent[];
};

// Citizen: upcoming events they've RSVP'd to.
export default function MyEvents({ events }: Props) {
  const rsvps = useRsvps();
  const myEventIDs = new Set(rsvps.filter((r) => r.citizenID === CURRENT_CITIZEN_ID).map((r) => r.eventID));
  const myEvents = events
    .filter((e) => myEventIDs.has(e.eventID) && e.date >= today())
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <h2>My upcoming events</h2>
      {myEvents.length === 0 ? (
        <p className="muted">You haven't RSVP'd to any upcoming events yet.</p>
      ) : (
        <ul className="my-events">
          {myEvents.map((e) => (
            <li key={e.eventID}>
              <strong>{e.title}</strong> <span className="muted">· {e.date} · {e.location}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
