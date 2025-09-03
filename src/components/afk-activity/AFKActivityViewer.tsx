import type { AFKActivityBucket } from '../../types/activityWatch';
import { formatDuration, formatTimestamp } from '../../utils/dateUtils';
import { Clock, User, UserX } from 'lucide-react';

export default function AFKActivityViewer({ afkActivity }: { afkActivity: AFKActivityBucket }) {
  const events = afkActivity.events;

  // Calculate statistics
  const totalAFKTime = events
    .filter(event => event.data.status === 'afk')
    .reduce((sum, event) => sum + event.duration, 0);
  
  const totalActiveTime = events
    .filter(event => event.data.status === 'not-afk')
    .reduce((sum, event) => sum + event.duration, 0);

  const totalTime = totalAFKTime + totalActiveTime;
  const afkPercentage = totalTime > 0 ? (totalAFKTime / totalTime) * 100 : 0;
  const activePercentage = totalTime > 0 ? (totalActiveTime / totalTime) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center">
            <User className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">{formatDuration(totalActiveTime)}</div>
              <div className="text-sm text-gray-500">Active Time ({activePercentage.toFixed(1)}%)</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center">
            <UserX className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">{formatDuration(totalAFKTime)}</div>
              <div className="text-sm text-gray-500">AFK Time ({afkPercentage.toFixed(1)}%)</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">{formatDuration(totalTime)}</div>
              <div className="text-sm text-gray-500">Total Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Activity Timeline</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Start Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  End Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {events.map((event, index) => {
                const startTime = new Date(event.timestamp);
                const endTime = new Date(startTime.getTime() + event.duration * 1000);
                
                return (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {event.data.status === 'afk' ? (
                          <>
                            <UserX className="h-4 w-4 text-red-500 mr-2" />
                            <span className="text-sm font-medium text-red-700">Away</span>
                          </>
                        ) : (
                          <>
                            <User className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm font-medium text-green-700">Active</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDuration(event.duration)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatTimestamp(event.timestamp)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatTimestamp(endTime.toISOString())}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
