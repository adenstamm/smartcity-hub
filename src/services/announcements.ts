import { useEffect, useState } from 'react';
import type { Announcement } from '../types';
import { Subject } from '../patterns/Observer';
import { today } from '../utils/date';
import { load, save } from '../utils/storage';

// this is the subject for announcements in our observer pattern
// the admin manager, citizen feed and navbar bell listen for changes

const idNumber = (a: Announcement) => Number(a.announcementID.slice(1));

class AnnouncementService extends Subject<Announcement[]> {
  private announcements: Announcement[] = load('announcements', []);
  private nextID = Math.max(0, ...this.announcements.map(idNumber)) + 1;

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
    save('announcements', this.announcements);
    this.notify(this.getAll());
  }

  remove(announcementID: string) {
    this.announcements = this.announcements.filter((a) => a.announcementID !== announcementID);
    save('announcements', this.announcements);
    this.notify(this.getAll());
  }
    flag(announcementID: string) {
    this.announcements = this.announcements.map((a) =>
      a.announcementID === announcementID ? { ...a, flagged: true } : a
    );
    save('announcements', this.announcements);
    this.notify(this.getAll());
  }

  dismissFlag(announcementID: string) {
    this.announcements = this.announcements.map((a) =>
      a.announcementID === announcementID ? { ...a, flagged: false } : a
    );
    save('announcements', this.announcements);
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
