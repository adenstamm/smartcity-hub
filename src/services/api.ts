import type { CommunityEvent } from '../types';

// mock event data for phase iii part 1
// we'll use fetch here when we connect the backend

const mockEvents: CommunityEvent[] = [
  { eventID: 'E1', title: 'Farmers Market', category: 'Community', date: '2026-11-08', location: 'Town Square', description: 'Local produce, crafts, and food trucks.' },
  { eventID: 'E2', title: 'Youth Soccer Tournament', category: 'Sports', date: '2026-11-14', location: 'Riverside Park', description: 'Weekend tournament for ages 8-14.' },
  { eventID: 'E3', title: 'Free Coding Workshop', category: 'Education', date: '2026-11-15', location: 'Central Library', description: 'Intro to web development for beginners.' },
  { eventID: 'E4', title: 'Lake Cleanup Day', category: 'Volunteer', date: '2026-11-21', location: 'City Lake', description: 'Help clean up the shoreline. Gloves provided.' },
  { eventID: 'E5', title: 'Mural Unveiling', category: 'Arts', date: '2026-11-22', location: 'Main Street', description: 'Meet the artists behind the new downtown mural.' },
  { eventID: 'E6', title: 'City Council Town Hall', category: 'Community', date: '2026-12-02', location: 'City Hall', description: "Open forum on next year's budget." },
];

export async function getEvents(): Promise<CommunityEvent[]> {
  return mockEvents;
}

// stays in memory
export function createEvent(
  title: string,
  description: string,
  category: string,
  date: string,
  location: string,
): CommunityEvent {
  const newEvent: CommunityEvent = {
    eventID: crypto.randomUUID(),
    title,
    description,
    category,
    date,
    location,
  };

  mockEvents.push(newEvent);
  return newEvent;
}
