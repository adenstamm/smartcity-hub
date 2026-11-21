// shared types from our phase ii class diagram
// backend data should use these same field names

export type CommunityEvent = {
  eventID: string;
  title: string;
  description: string;
  category: string;
  date: string; // YYYY-MM-DD
  location: string;
  isFree: boolean;
};

export type ServiceRequestHistoryEntry = {
  status: string;
  changedAt: string; // date and time saved as an ISO string
};

export type ServiceRequest = {
  requestID: string;
  citizenID: string;
  description: string;
  category: string;
  dateSubmitted: string; // YYYY-MM-DD
  status: string; // 'Submitted' | 'Assigned' | 'In Progress' | 'Resolved'
  assignedTo?: string; // crew or staff member handling this request
  history?: ServiceRequestHistoryEntry[];
};

export type Announcement = {
  announcementID: string;
  title: string;
  message: string;
  priority: 'Info' | 'Alert';
  datePosted: string; // YYYY-MM-DD
  flagged?: boolean;
};

export type Rsvp = {
  eventID: string;
  citizenID: string;
};
