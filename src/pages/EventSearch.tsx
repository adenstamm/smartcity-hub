import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import { useRsvps } from '../services/rsvps';
import type { CommunityEvent } from '../types';
import EventCard from '../components/EventCard';
import { searchService } from '../patterns/EventSearchStrategy';
import type { SearchFilters } from '../patterns/EventSearchStrategy';
import { today } from '../utils/date';

const CATEGORIES = ['All', 'Music', 'Tech', 'Sports', 'Social', 'Career', 'Community'];

const emptyFilters: SearchFilters = {
  keyword: '',
  category: 'All',
  from: '',
  to: '',
  location: '',
  admission: 'All',
};

export default function EventSearch() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [filters, setFilters] = useState<SearchFilters>(emptyFilters);
  const [sortBy, setSortBy] = useState('category');
  const rsvps = useRsvps();

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  const updateFilter = (key: keyof SearchFilters, value: string) => {
    setFilters({ ...filters, [key]: value });
  };

  const rsvpCount = (eventID: string) => rsvps.filter((r) => r.eventID === eventID).length;

  // upcoming only, then every filter, then sort
  const upcoming = events.filter((e) => e.date >= today());
  const results = searchService.executeSearch(upcoming, filters).sort((a, b) => {
    if (sortBy === 'popular') return rsvpCount(b.eventID) - rsvpCount(a.eventID);
    if (sortBy === 'date') return a.date.localeCompare(b.date);
    return a.category.localeCompare(b.category) || a.date.localeCompare(b.date);
  });

  return (
    <section>
      <h1>Search Community Events</h1>

      <div className="chips">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={filters.category === c ? 'chip chip-active' : 'chip'}
            onClick={() => updateFilter('category', c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Keyword"
          value={filters.keyword}
          onChange={(e) => updateFilter('keyword', e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          value={filters.location}
          onChange={(e) => updateFilter('location', e.target.value)}
        />
        <label>
          From <input type="date" value={filters.from} onChange={(e) => updateFilter('from', e.target.value)} />
        </label>
        <label>
          To <input type="date" value={filters.to} onChange={(e) => updateFilter('to', e.target.value)} />
        </label>
        <select value={filters.admission} onChange={(e) => updateFilter('admission', e.target.value)}>
          <option value="All">Free and paid</option>
          <option value="Free">Free only</option>
          <option value="Paid">Paid only</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="category">Sort by category</option>
          <option value="date">Sort by date</option>
          <option value="popular">Most popular</option>
        </select>
        <button onClick={() => setFilters(emptyFilters)}>Clear filters</button>
      </div>

      <p className="muted">{results.length} upcoming event(s) found</p>
      <div className="grid">
        {results.map((event) => (
          <EventCard key={event.eventID} event={event} />
        ))}
      </div>
    </section>
  );
}