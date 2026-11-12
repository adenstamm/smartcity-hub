import type { CommunityEvent, ServiceRequest } from '../types';

// Mock data for Phase III Part 1.
// Later, each function will call the Node/Express API with fetch instead, e.g.
//   const res = await fetch('http://localhost:3000/api/events');
//   return res.json();

const mockEvents: CommunityEvent[] = [
  { eventID: 'E1', title: 'Farmers Market', category: 'Community', date: '2026-11-08', location: 'Town Square', description: 'Local produce, crafts, and food trucks.' },
  { eventID: 'E2', title: 'Youth Soccer Tournament', category: 'Sports', date: '2026-11-14', location: 'Riverside Park', description: 'Weekend tournament for ages 8-14.' },
  { eventID: 'E3', title: 'Free Coding Workshop', category: 'Education', date: '2026-11-15', location: 'Central Library', description: 'Intro to web development for beginners.' },
  { eventID: 'E4', title: 'Lake Cleanup Day', category: 'Volunteer', date: '2026-11-21', location: 'City Lake', description: 'Help clean up the shoreline. Gloves provided.' },
  { eventID: 'E5', title: 'Mural Unveiling', category: 'Arts', date: '2026-11-22', location: 'Main Street', description: 'Meet the artists behind the new downtown mural.' },
  { eventID: 'E6', title: 'City Council Town Hall', category: 'Community', date: '2026-12-02', location: 'City Hall', description: "Open forum on next year's budget." },
];

const mockServiceRequests: ServiceRequest[] = [
  { requestID: 'R101', description: 'Pothole on 5th Ave', category: 'Public Works', dateSubmitted: '2026-11-01', status: 'Submitted' },
  { requestID: 'R102', description: 'Broken streetlight on Elm St', category: 'Utilities', dateSubmitted: '2026-11-02', status: 'Assigned' },
  { requestID: 'R103', description: 'Graffiti at bus stop', category: 'Parks & Rec', dateSubmitted: '2026-11-03', status: 'In Progress' },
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
