import { WebActivityFilters as FiltersType } from '../../types/activityWatch';
import { Search, Calendar, Clock, Eye, EyeOff, Volume2, VolumeX } from 'lucide-react';

interface WebActivityFiltersProps {
  filters: FiltersType;
  availableDomains: string[];
  onFilterChange: <K extends keyof FiltersType>(key: K, value: FiltersType[K]) => void;
}

export default function WebActivityFilters({ 
  filters, 
  availableDomains, 
  onFilterChange 
}: WebActivityFiltersProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Search className="h-4 w-4 inline mr-1" />
            Search
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Search URLs, titles, or domains..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Domain Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Domain
          </label>
          <select
            value={filters.domain}
            onChange={(e) => onFilterChange('domain', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All domains</option>
            {availableDomains.map(domain => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
        </div>

        {/* Duration Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Clock className="h-4 w-4 inline mr-1" />
            Min Duration (seconds)
          </label>
          <input
            type="number"
            value={filters.minDuration}
            onChange={(e) => onFilterChange('minDuration', Number(e.target.value))}
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Incognito Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Eye className="h-4 w-4 inline mr-1" />
            Incognito Mode
          </label>
          <select
            value={filters.incognito === null ? '' : filters.incognito.toString()}
            onChange={(e) => {
              const value = e.target.value === '' ? null : e.target.value === 'true';
              onFilterChange('incognito', value);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All</option>
            <option value="false">Normal browsing</option>
            <option value="true">Incognito only</option>
          </select>
        </div>

        {/* Audible Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Volume2 className="h-4 w-4 inline mr-1" />
            Audio
          </label>
          <select
            value={filters.audible === null ? '' : filters.audible.toString()}
            onChange={(e) => {
              const value = e.target.value === '' ? null : e.target.value === 'true';
              onFilterChange('audible', value);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All</option>
            <option value="false">Silent</option>
            <option value="true">With audio</option>
          </select>
        </div>

        {/* Time Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="h-4 w-4 inline mr-1" />
            Date Range
          </label>
          <div className="space-y-2">
            <input
              type="date"
              value={filters.timeRange.start ? filters.timeRange.start.toISOString().split('T')[0] : ''}
              onChange={(e) => {
                const start = e.target.value ? new Date(e.target.value) : null;
                onFilterChange('timeRange', { ...filters.timeRange, start });
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={filters.timeRange.end ? filters.timeRange.end.toISOString().split('T')[0] : ''}
              onChange={(e) => {
                const end = e.target.value ? new Date(e.target.value) : null;
                onFilterChange('timeRange', { ...filters.timeRange, end });
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
