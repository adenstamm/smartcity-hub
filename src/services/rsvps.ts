import { useEffect, useState } from 'react';
import type { Rsvp } from '../types';
import { Subject } from '../patterns/Observer';
import { load, save } from '../utils/storage';

// no login yet, current user is C1.
export const CURRENT_CITIZEN_ID = 'C1';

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


export function useRsvps(): Rsvp[] {
  const [rsvps, setRsvps] = useState(() => rsvpService.getAll());
  useEffect(() => rsvpService.subscribe(setRsvps), []);
  return rsvps;
}
