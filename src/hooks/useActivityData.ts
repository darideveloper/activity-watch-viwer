import { useState, useEffect } from 'react';
import { ActivityWatchService } from '../services/activityWatchService';
import type { ActivityWatchData, WebActivityBucket, AFKActivityBucket } from '../types/activityWatch';

interface UseActivityDataReturn {
  data: ActivityWatchData | null;
  webActivity: WebActivityBucket | null;
  afkActivity: AFKActivityBucket | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useActivityData = (origin: string): UseActivityDataReturn => {
  const [data, setData] = useState<ActivityWatchData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!origin) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const activityData = await ActivityWatchService.getActivityData(origin);
      setData(activityData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch activity data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [origin]);

  const webActivity = data ? ActivityWatchService.getWebActivityBucket(data) : null;
  const afkActivity = data ? ActivityWatchService.getAFKActivityBucket(data) : null;

  return {
    data,
    webActivity,
    afkActivity,
    loading,
    error,
    refetch: fetchData,
  };
};
