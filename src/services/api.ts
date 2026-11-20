import type { CommunityEvent, ServiceRequest } from '../types';
import { load, save } from '../utils/storage';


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

const mockServiceRequests: ServiceRequest[] = [
  { requestID: 'R101', description: 'Pothole on 5th Ave', category: 'Public Works', dateSubmitted: '2026-11-01', status: 'Submitted' },
  { requestID: 'R102', description: 'Broken streetlight on Elm St', category: 'Utilities', dateSubmitted: '2026-11-02', status: 'Assigned' },
  { requestID: 'R103', description: 'Graffiti at bus stop', category: 'Parks & Rec', dateSubmitted: '2026-11-03', status: 'In Progress' },
];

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
export async function getServiceRequests(): Promise<ServiceRequest[]> {
  return mockServiceRequests;
}

export function createServiceRequest(description: string, category: string): ServiceRequest {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  const newRequest: ServiceRequest = {
    requestID: crypto.randomUUID(),
    description,
    category,
    dateSubmitted: `${year}-${month}-${day}`,
    status: 'Submitted',
  };

  mockServiceRequests.push(newRequest);
  return newRequest;
}
