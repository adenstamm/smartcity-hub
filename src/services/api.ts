import type { CommunityEvent } from '../types';
import { load, save } from '../utils/storage';

// mock event data for phase iii part 1
// we'll use fetch here when we connect the backend

const initialEvents: CommunityEvent[] = [
  { eventID: 'E1', title: 'Holiday Jazz Night', category: 'Music', date: '2026-12-05', location: 'Downtown Amphitheater', isFree: false, description: 'Live jazz from local bands. Tickets $15.' },
  { eventID: 'E2', title: 'Youth Soccer Tournament', category: 'Sports', date: '2026-11-28', location: 'Riverside Park', isFree: true, description: 'Weekend tournament for ages 8-14.' },
  { eventID: 'E3', title: 'Intro to Coding Workshop', category: 'Tech', date: '2026-12-03', location: 'Central Library', isFree: true, description: 'Beginner web development, laptops provided.' },
  { eventID: 'E4', title: 'Lake Cleanup Day', category: 'Community', date: '2026-11-22', location: 'City Lake', isFree: true, description: 'Help clean up the shoreline. Gloves provided.' },
  { eventID: 'E5', title: 'Winter Career Fair', category: 'Career', date: '2026-12-10', location: 'Convention Center', isFree: true, description: 'Meet local employers hiring for full-time and internship roles.' },
  { eventID: 'E6', title: 'Holiday Social Mixer', category: 'Social', date: '2026-12-12', location: 'Community Center', isFree: false, description: 'Food, games, and music. $10 entry.' },
  { eventID: 'E7', title: 'City Council Town Hall', category: 'Community', date: '2026-12-02', location: 'City Hall', isFree: true, description: "Open forum on next year's budget." },
  { eventID: 'E8', title: 'Smart City Tech Meetup', category: 'Tech', date: '2026-12-08', location: 'Innovation Hub', isFree: false, description: 'Talks on transit data and city apps. $5 entry.' },
];

const events: CommunityEvent[] = load('events', initialEvents);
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
