// ActivityWatch Data Types
export interface ActivityWatchEvent {
  data: Record<string, any>;
  duration: number;
  timestamp: string;
}

export interface ActivityWatchBucket {
  id: string;
  data: Record<string, any>;
  name: string | null;
  type: string;
  client: string;
  events: ActivityWatchEvent[];
  created: string;
  hostname: string;
}

export interface ActivityWatchData {
  activity: {
    buckets: Record<string, ActivityWatchBucket>;
  };
}

// Web Activity Specific Types
export interface WebActivityEvent extends ActivityWatchEvent {
  data: {
    url: string;
    title: string;
    audible: boolean;
    tabCount: number;
    incognito: boolean;
  };
}

export interface WebActivityBucket extends ActivityWatchBucket {
  type: 'web.tab.current';
  events: WebActivityEvent[];
}

// AFK Activity Specific Types
export interface AFKActivityEvent extends ActivityWatchEvent {
  data: {
    status: 'afk' | 'not-afk';
  };
}

export interface AFKActivityBucket extends ActivityWatchBucket {
  type: 'afkstatus';
  events: AFKActivityEvent[];
}

// Filter and Search Types
export interface WebActivityFilters {
  search: string;
  domain: string;
  timeRange: {
    start: Date | null;
    end: Date | null;
  };
  minDuration: number;
  maxDuration: number;
  incognito: boolean | null;
  audible: boolean | null;
}

export interface ActivityStats {
  totalTime: number;
  uniqueDomains: number;
  totalEvents: number;
  averageSessionDuration: number;
  mostVisitedDomain: string;
}
