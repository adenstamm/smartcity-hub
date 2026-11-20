import type { CommunityEvent } from '../types';
import RsvpButton from './RsvpButton';

type Props = {
  event: CommunityEvent;
};

export default function EventCard({ event }: Props) {
  return (
    <div className="card">
      <span className="tag">{event.category}</span>
      <span className="tag tag-admission">{event.isFree ? 'Free' : 'Paid'}</span>
      <h3>{event.title}</h3>
      <p className="muted">{event.date} · {event.location}</p>
      <p>{event.description}</p>
      <RsvpButton eventID={event.eventID} />
    </div>
  );
}
