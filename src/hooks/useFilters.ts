import { useState, useMemo } from 'react';
import { WebActivityFilters, WebActivityEvent } from '../types/activityWatch';
import { extractDomain, categorizeUrl } from '../utils/urlUtils';
import { isWithinTimeRange } from '../utils/dateUtils';

const initialFilters: WebActivityFilters = {
  search: '',
  domain: '',
  timeRange: {
    start: null,
    end: null,
  },
  minDuration: 0,
  maxDuration: Infinity,
  incognito: null,
  audible: null,
};

export const useFilters = (events: WebActivityEvent[]) => {
  const [filters, setFilters] = useState<WebActivityFilters>(initialFilters);

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const { data } = event;
      
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          data.url.toLowerCase().includes(searchLower) ||
          data.title.toLowerCase().includes(searchLower) ||
          extractDomain(data.url).toLowerCase().includes(searchLower);
        
        if (!matchesSearch) return false;
      }
      
      // Domain filter
      if (filters.domain) {
        const eventDomain = extractDomain(data.url);
        if (eventDomain !== filters.domain) return false;
      }
      
      // Time range filter
      if (filters.timeRange.start && filters.timeRange.end) {
        if (!isWithinTimeRange(data.timestamp, filters.timeRange.start, filters.timeRange.end)) {
          return false;
        }
      }
      
      // Duration filters
      if (event.duration < filters.minDuration || event.duration > filters.maxDuration) {
        return false;
      }
      
      // Incognito filter
      if (filters.incognito !== null && data.incognito !== filters.incognito) {
        return false;
      }
      
      // Audible filter
      if (filters.audible !== null && data.audible !== filters.audible) {
        return false;
      }
      
      return true;
    });
  }, [events, filters]);

  const availableDomains = useMemo(() => {
    const domains = new Set(events.map(event => extractDomain(event.data.url)));
    return Array.from(domains).sort();
  }, [events]);

  const updateFilter = <K extends keyof WebActivityFilters>(
    key: K,
    value: WebActivityFilters[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return {
    filters,
    filteredEvents,
    availableDomains,
    updateFilter,
    resetFilters,
  };
};
