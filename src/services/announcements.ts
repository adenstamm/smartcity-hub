import { useEffect, useState } from 'react';
import type { Announcement } from '../types';
import { Subject } from '../patterns/Observer';
import { today } from '../utils/date';

// this is the subject for announcements in our observer pattern
// the admin manager, citizen feed and navbar bell listen for changes
// mock data for now, later we'll call /api/announcements on the backend

const idNumber = (a: Announcement) => Number(a.announcementID.slice(1));

class AnnouncementService extends Subject<Announcement[]> {
  private announcements: Announcement[] = [
    { announcementID: 'A1', title: 'Holiday trash schedule', message: 'Pickup moves one day later during Thanksgiving week.', priority: 'Info', datePosted: '2026-11-09' },
    { announcementID: 'A2', title: 'Water main repair on Elm St', message: 'Expect low water pressure on Nov 18 from 8am to 2pm.', priority: 'Alert', datePosted: '2026-11-10' },
  ];
  private nextID = 3;

  // alerts first, then newest first
  getAll(): Announcement[] {
    return [...this.announcements].sort((a, b) => {
      if (a.priority !== b.priority) return a.priority === 'Alert' ? -1 : 1;
      return b.datePosted.localeCompare(a.datePosted) || idNumber(b) - idNumber(a);
    });
  }

  post(title: string, message: string, priority: Announcement['priority']) {
    this.announcements.push({
      announcementID: `A${this.nextID++}`,
      title: title.trim(),
      message: message.trim(),
      priority,
      datePosted: today(),
    });
    this.notify(this.getAll());
  }

  remove(announcementID: string) {
    this.announcements = this.announcements.filter((a) => a.announcementID !== announcementID);
    this.notify(this.getAll());
  }
}

export const announcementService = new AnnouncementService();

// this hook listens for announcement changes
export function useAnnouncements(): Announcement[] {
  const [announcements, setAnnouncements] = useState(() => announcementService.getAll());
  useEffect(() => announcementService.subscribe(setAnnouncements), []);
  return announcements;
}
