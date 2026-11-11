import type { CommunityEvent } from '../types';

// Strategy pattern (Phase II, Design Pattern 2).
// Each search type is its own strategy, so EventSearchService doesn't need
// to know how any particular search works.

export interface EventSearchStrategy {
  name: string;
  search(events: CommunityEvent[], criteria: string): CommunityEvent[];
}

const contains = (text: string, criteria: string) =>
  text.toLowerCase().includes(criteria.trim().toLowerCase());

export class KeywordSearchStrategy implements EventSearchStrategy {
  name = 'Keyword';
  search(events: CommunityEvent[], criteria: string) {
    return events.filter((e) => contains(e.title, criteria) || contains(e.description, criteria));
  }
}

export class CategorySearchStrategy implements EventSearchStrategy {
  name = 'Category';
  search(events: CommunityEvent[], criteria: string) {
    return events.filter((e) => contains(e.category, criteria));
  }
}

export class DateSearchStrategy implements EventSearchStrategy {
  name = 'Date';
  search(events: CommunityEvent[], criteria: string) {
    // Matches full or partial dates, e.g. "2026-11" for all November events
    return events.filter((e) => e.date.startsWith(criteria.trim()));
  }
}

export class LocationSearchStrategy implements EventSearchStrategy {
  name = 'Location';
  search(events: CommunityEvent[], criteria: string) {
    return events.filter((e) => contains(e.location, criteria));
  }
}

export class EventSearchService {
  private strategy: EventSearchStrategy;

  constructor(strategy: EventSearchStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: EventSearchStrategy) {
    this.strategy = strategy;
  }

  executeSearch(events: CommunityEvent[], criteria: string): CommunityEvent[] {
    if (!criteria.trim()) return events;
    return this.strategy.search(events, criteria);
  }
}

export const searchStrategies: EventSearchStrategy[] = [
  new KeywordSearchStrategy(),
  new CategorySearchStrategy(),
  new DateSearchStrategy(),
  new LocationSearchStrategy(),
];
