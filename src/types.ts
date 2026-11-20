// matches class diagram

export type CommunityEvent = {
  eventID: string;
  title: string;
  description: string;
  category: string;
  date: string; // YYYY-MM-DD
  location: string;
  isFree: boolean;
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
  flagged?: boolean;
};

export type Rsvp = {
  eventID: string;
  citizenID: string;
};
