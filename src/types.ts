// Shared data shapes, based on our Phase II class diagram.
// The Node/Express API should send data with these same field names.

export type CommunityEvent = {
  eventID: string;
  title: string;
  description: string;
  category: string;
  date: string; // YYYY-MM-DD
  location: string;
};

export type ServiceRequest = {
  requestID: string;
  description: string;
  category: string;
  dateSubmitted: string; // YYYY-MM-DD
  status: string; // 'Submitted' | 'Assigned' | 'In Progress' | 'Resolved'
};

export type Announcement = {
  announcementID: string;
  title: string;
  message: string;
  priority: 'Info' | 'Alert';
  datePosted: string; // YYYY-MM-DD
};

export type Rsvp = {
  eventID: string;
  citizenID: string;
};
