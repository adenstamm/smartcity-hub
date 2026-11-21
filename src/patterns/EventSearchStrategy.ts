import type { CommunityEvent } from '../types';

// strategy pattern from phase ii, pattern 2
// each search type has its own strategy
// the service runs them together so all filters apply

export type SearchFilters = {
  keyword: string;
  category: string; // 'All' or a category
  from: string; // YYYY-MM-DD or ''
  to: string; // YYYY-MM-DD or ''
  location: string;
  admission: string; // 'All' | 'Free' | 'Paid'
};

export interface EventSearchStrategy {
  name: string;
  search(events: CommunityEvent[], filters: SearchFilters): CommunityEvent[];
}

const contains = (text: string, value: string) =>
  text.toLowerCase().includes(value.trim().toLowerCase());

export class KeywordSearchStrategy implements EventSearchStrategy {
  name = 'Keyword';
  search(events: CommunityEvent[], filters: SearchFilters) {
    if (!filters.keyword.trim()) return events;
    return events.filter((e) => contains(e.title, filters.keyword) || contains(e.description, filters.keyword));
  }
}

export class CategorySearchStrategy implements EventSearchStrategy {
  name = 'Category';
  search(events: CommunityEvent[], filters: SearchFilters) {
    if (filters.category === 'All') return events;
    return events.filter((e) => e.category === filters.category);
  }
}

export class DateSearchStrategy implements EventSearchStrategy {
  name = 'Date';
  search(events: CommunityEvent[], filters: SearchFilters) {
    return events.filter(
      (e) => (!filters.from || e.date >= filters.from) && (!filters.to || e.date <= filters.to)
    );
  }
}

export class LocationSearchStrategy implements EventSearchStrategy {
  name = 'Location';
  search(events: CommunityEvent[], filters: SearchFilters) {
    if (!filters.location.trim()) return events;
    return events.filter((e) => contains(e.location, filters.location));
  }
}

export class AdmissionSearchStrategy implements EventSearchStrategy {
  name = 'Admission';
  search(events: CommunityEvent[], filters: SearchFilters) {
    if (filters.admission === 'All') return events;
    return events.filter((e) => e.isFree === (filters.admission === 'Free'));
  }
}

export class EventSearchService {
  private strategies: EventSearchStrategy[] = [];

  addStrategy(strategy: EventSearchStrategy) {
    this.strategies.push(strategy);
  }

  // runs every strategy in order, so all filters apply together
  executeSearch(events: CommunityEvent[], filters: SearchFilters): CommunityEvent[] {
    return this.strategies.reduce((results, strategy) => strategy.search(results, filters), events);
  }
}

export const searchService = new EventSearchService();
searchService.addStrategy(new KeywordSearchStrategy());
searchService.addStrategy(new CategorySearchStrategy());
searchService.addStrategy(new DateSearchStrategy());
searchService.addStrategy(new LocationSearchStrategy());
searchService.addStrategy(new AdmissionSearchStrategy());