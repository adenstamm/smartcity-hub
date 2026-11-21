import { useEffect, useState } from 'react';
import type { Rsvp } from '../types';
import { Subject } from '../patterns/Observer';
import { load, save } from '../utils/storage';

// RSVPs stay separate from the event data
// this lets people RSVP to events the admin creates
// this is also a subject, so the buttons, event list and admin stats update together

// no login yet, so we're using C1
export const CURRENT_CITIZEN_ID = 'C1';

// a few RSVPs from other citizens so the stats have something to show
const initialRsvps: Rsvp[] = [
  { eventID: 'E2', citizenID: 'C2' },
  { eventID: 'E2', citizenID: 'C3' },
  { eventID: 'E3', citizenID: 'C2' },
  { eventID: 'E4', citizenID: 'C3' },
  { eventID: 'E4', citizenID: 'C4' },
  { eventID: 'E4', citizenID: 'C5' },
];

class RsvpService extends Subject<Rsvp[]> {
  private rsvps: Rsvp[] = load('rsvps', initialRsvps);

  getAll(): Rsvp[] {
    return [...this.rsvps];
  }

  toggle(eventID: string, citizenID: string) {
    const going = this.rsvps.some((r) => r.eventID === eventID && r.citizenID === citizenID);
    this.rsvps = going
      ? this.rsvps.filter((r) => !(r.eventID === eventID && r.citizenID === citizenID))
      : [...this.rsvps, { eventID, citizenID }];
    save('rsvps', this.rsvps);
    this.notify(this.getAll());
  }
}

export const rsvpService = new RsvpService();

// this hook listens for RSVP changes
export function useRsvps(): Rsvp[] {
  const [rsvps, setRsvps] = useState(() => rsvpService.getAll());
  useEffect(() => rsvpService.subscribe(setRsvps), []);
  return rsvps;
}
