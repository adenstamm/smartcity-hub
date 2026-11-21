import type { CommunityEvent } from '../types';
import { load, save } from '../utils/storage';

// load saved events or start with an empty list
const events: CommunityEvent[] = load('events', []);
const saveEvents = () => save('events', events);

export async function getEvents(): Promise<CommunityEvent[]> {
  return events;
}

export function createEvent(
  title: string,
  description: string,
  category: string,
  date: string,
  location: string,
  isFree: boolean,
): CommunityEvent {
  const newEvent: CommunityEvent = {
    eventID: crypto.randomUUID(),
    title,
    description,
    category,
    date,
    location,
    isFree,
  };

  events.push(newEvent);
  saveEvents();
  return newEvent;
}

export function updateEvent(updated: CommunityEvent) {
  const index = events.findIndex((e) => e.eventID === updated.eventID);
  if (index !== -1) {
    events[index] = updated;
    saveEvents();
  }
}

export function deleteEvent(eventID: string) {
  const index = events.findIndex((e) => e.eventID === eventID);
  if (index !== -1) {
    events.splice(index, 1);
    saveEvents();
  }
}
