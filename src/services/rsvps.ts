import { useEffect, useState } from 'react';
import type { Rsvp } from '../types';
import { Subject } from '../patterns/Observer';

// RSVPs are kept separate from CommunityEvent, so events created by the admin
// can be RSVP'd to without changing the event data shape.
// Also a Subject: every RSVP button, "My upcoming events" and the admin's
// engagement stats update together when someone RSVPs.

// There's no login yet, so the citizen using the app is always C1.
export const CURRENT_CITIZEN_ID = 'C1';

class RsvpService extends Subject<Rsvp[]> {
  // A few RSVPs from other citizens so the engagement stats have data
  private rsvps: Rsvp[] = [
    { eventID: 'E2', citizenID: 'C2' },
    { eventID: 'E2', citizenID: 'C3' },
    { eventID: 'E3', citizenID: 'C2' },
    { eventID: 'E4', citizenID: 'C3' },
    { eventID: 'E4', citizenID: 'C4' },
    { eventID: 'E4', citizenID: 'C5' },
  ];

  getAll(): Rsvp[] {
    return [...this.rsvps];
  }

  toggle(eventID: string, citizenID: string) {
    const going = this.rsvps.some((r) => r.eventID === eventID && r.citizenID === citizenID);
    this.rsvps = going
      ? this.rsvps.filter((r) => !(r.eventID === eventID && r.citizenID === citizenID))
      : [...this.rsvps, { eventID, citizenID }];
    this.notify(this.getAll());
  }
}

export const rsvpService = new RsvpService();

// React hook: subscribes a component to RSVP changes.
export function useRsvps(): Rsvp[] {
  const [rsvps, setRsvps] = useState(() => rsvpService.getAll());
  useEffect(() => rsvpService.subscribe(setRsvps), []);
  return rsvps;
}
