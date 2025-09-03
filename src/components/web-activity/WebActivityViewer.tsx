import { useState } from 'react';
import type { WebActivityBucket } from '../../types/activityWatch';
import { useFilters } from '../../hooks/useFilters';
import WebActivityFilters from './WebActivityFilters';
import WebActivityList from './WebActivityList';
import WebActivityStats from './WebActivityStats';
import { BarChart3, List, Filter } from 'lucide-react';

type ViewMode = 'list' | 'stats';

export default function WebActivityViewer({ webActivity }: { webActivity: WebActivityBucket }) {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const { filters, filteredEvents, availableDomains, updateFilter, resetFilters } = useFilters(webActivity.events);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${
              viewMode === 'list'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <List className="h-4 w-4 mr-2" />
            List View
          </button>
          <button
            onClick={() => setViewMode('stats')}
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${
              viewMode === 'stats'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Statistics
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            {filteredEvents.length} of {webActivity.events.length} events
          </span>
          <button
            onClick={resetFilters}
            className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
          >
            <Filter className="h-4 w-4 mr-2" />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Filters */}
      <WebActivityFilters
        filters={filters}
        availableDomains={availableDomains}
        onFilterChange={updateFilter}
      />

      {/* Content */}
      {viewMode === 'list' ? (
        <WebActivityList events={filteredEvents} />
      ) : (
        <WebActivityStats events={filteredEvents} />
      )}
    </div>
  );
}
