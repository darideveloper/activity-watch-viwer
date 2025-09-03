import { apiClient } from './api';
import type { ActivityWatchData, WebActivityBucket, AFKActivityBucket } from '../types/activityWatch';

export class ActivityWatchService {
  /**
   * Fetch activity data for a specific origin
   */
  static async getActivityData(origin: string): Promise<ActivityWatchData> {
    try {
      const response = await apiClient.get(`/logs/${origin}/`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch activity data for origin: ${origin}`, error);
      throw error;
    }
  }

  /**
   * Get web activity bucket from activity data
   */
  static getWebActivityBucket(data: ActivityWatchData): WebActivityBucket | null {
    const buckets = data.activity.buckets;
    
    // Find the web activity bucket (usually contains 'web' in the key)
    const webBucketKey = Object.keys(buckets).find(key => 
      key.includes('web') && buckets[key].type === 'web.tab.current'
    );
    
    if (!webBucketKey) {
      return null;
    }
    
    return buckets[webBucketKey] as WebActivityBucket;
  }

  /**
   * Get AFK activity bucket from activity data
   */
  static getAFKActivityBucket(data: ActivityWatchData): AFKActivityBucket | null {
    const buckets = data.activity.buckets;
    
    // Find the AFK activity bucket
    const afkBucketKey = Object.keys(buckets).find(key => 
      key.includes('afk') && buckets[key].type === 'afkstatus'
    );
    
    if (!afkBucketKey) {
      return null;
    }
    
    return buckets[afkBucketKey] as AFKActivityBucket;
  }

  /**
   * Get all available bucket types
   */
  static getBucketTypes(data: ActivityWatchData): string[] {
    return Object.values(data.activity.buckets).map(bucket => bucket.type);
  }

  /**
   * Get hostname from activity data
   */
  static getHostname(data: ActivityWatchData): string | null {
    const buckets = Object.values(data.activity.buckets);
    return buckets.length > 0 ? buckets[0].hostname : null;
  }
}
