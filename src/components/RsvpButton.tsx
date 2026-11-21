import { CURRENT_CITIZEN_ID, rsvpService, useRsvps } from '../services/rsvps';

type Props = {
  eventID: string;
};

// lets the citizen add or remove their RSVP on an event card
export default function RsvpButton({ eventID }: Props) {
  const rsvps = useRsvps();
  const forEvent = rsvps.filter((r) => r.eventID === eventID);
  const going = forEvent.some((r) => r.citizenID === CURRENT_CITIZEN_ID);

  return (
    <div className="rsvp">
      <button className={going ? 'going' : ''} onClick={() => rsvpService.toggle(eventID, CURRENT_CITIZEN_ID)}>
        {going ? 'Going ✓' : 'RSVP'}
      </button>
      <span className="muted">{forEvent.length} going</span>
    </div>
  );
}
