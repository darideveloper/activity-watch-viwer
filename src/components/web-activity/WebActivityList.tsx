import type { WebActivityEvent } from '../../types/activityWatch';
import { formatDuration, formatTimestamp } from '../../utils/dateUtils';
import { extractDomain, getFaviconUrl, categorizeUrl, isSecureUrl } from '../../utils/urlUtils';
import { ExternalLink, Clock, Eye, EyeOff, Volume2, VolumeX, Lock, Unlock } from 'lucide-react';

interface WebActivityListProps {
  events: WebActivityEvent[];
}

export default function WebActivityList({ events }: WebActivityListProps) {
  if (events.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <p className="text-gray-500">No web activity events found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Website
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Duration
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {events.map((event, index) => {
              const domain = extractDomain(event.data.url);
              const category = categorizeUrl(event.data.url);
              
              return (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={getFaviconUrl(event.data.url)}
                        alt=""
                        className="h-4 w-4 mr-3"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {domain}
                        </div>
                        <div className="text-xs text-gray-500">
                          {category}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={event.data.title}>
                      {event.data.title}
                    </div>
                    <div className="text-xs text-gray-500 max-w-xs truncate" title={event.data.url}>
                      {event.data.url}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Clock className="h-4 w-4 mr-1" />
                      {formatDuration(event.duration)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatTimestamp(event.timestamp)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {/* Security indicator */}
                      <div title="Security status">
                        {isSecureUrl(event.data.url) ? (
                          <Lock className="h-4 w-4 text-green-500" />
                        ) : (
                          <Unlock className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      
                      {/* Incognito indicator */}
                      <div title="Browsing mode">
                        {event.data.incognito ? (
                          <EyeOff className="h-4 w-4 text-purple-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                      
                      {/* Audio indicator */}
                      <div title="Audio status">
                        {event.data.audible ? (
                          <Volume2 className="h-4 w-4 text-blue-500" />
                        ) : (
                          <VolumeX className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                      
                      {/* Tab count */}
                      <span className="text-xs text-gray-500" title="Tab count">
                        {event.data.tabCount} tabs
                      </span>
                      
                      {/* External link */}
                      <a
                        href={event.data.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:text-blue-700"
                        title="Open in new tab"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
