import type { CommunityEvent } from '../types';

// strategy pattern from phase ii, pattern 2
// each search type has its own strategy
// the service just runs whichever one we picked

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
    // matches a whole date or part of one, like 2026-11 for november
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
