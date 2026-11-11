import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import type { CommunityEvent } from '../types';
import EventCard from '../components/EventCard';
import { EventSearchService, searchStrategies } from '../patterns/EventSearchStrategy';

const searchService = new EventSearchService(searchStrategies[0]);

const placeholders: Record<string, string> = {
  Keyword: 'e.g. cleanup',
  Category: 'e.g. Sports',
  Date: 'e.g. 2026-11 or 2026-11-15',
  Location: 'e.g. Library',
};

export default function EventSearch() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [criteria, setCriteria] = useState('');
  const [strategyName, setStrategyName] = useState(searchStrategies[0].name);

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  // Pick the strategy the user chose, then let the service run it
  const strategy = searchStrategies.find((s) => s.name === strategyName) ?? searchStrategies[0];
  searchService.setStrategy(strategy);
  const results = searchService.executeSearch(events, criteria);

  return (
    <section>
      <h1>Search Community Events</h1>
      <div className="filters">
        <select value={strategyName} onChange={(e) => setStrategyName(e.target.value)}>
          {searchStrategies.map((s) => (
            <option key={s.name} value={s.name}>Search by {s.name}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder={placeholders[strategyName]}
          value={criteria}
          onChange={(e) => setCriteria(e.target.value)}
        />
      </div>
      <p className="muted">{results.length} event(s) found</p>
      <div className="grid">
        {results.map((event) => (
          <EventCard key={event.eventID} event={event} />
        ))}
      </div>
    </section>
  );
}
