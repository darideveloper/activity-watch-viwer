import type { WebActivityEvent } from '../../types/activityWatch';
import { formatDuration } from '../../utils/dateUtils';
import { extractDomain, categorizeUrl } from '../../utils/urlUtils';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface WebActivityStatsProps {
  events: WebActivityEvent[];
}

interface DomainStats {
  domain: string;
  totalTime: number;
  visitCount: number;
  category: string;
}

interface CategoryStats {
  category: string;
  totalTime: number;
  visitCount: number;
}

export default function WebActivityStats({ events }: WebActivityStatsProps) {
  if (events.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <p className="text-gray-500">No data available for statistics.</p>
      </div>
    );
  }

  // Calculate domain statistics
  const domainStats: Record<string, DomainStats> = {};
  const categoryStats: Record<string, CategoryStats> = {};

  events.forEach(event => {
    const domain = extractDomain(event.data.url);
    const category = categorizeUrl(event.data.url);
    
    // Domain stats
    if (!domainStats[domain]) {
      domainStats[domain] = {
        domain,
        totalTime: 0,
        visitCount: 0,
        category
      };
    }
    domainStats[domain].totalTime += event.duration;
    domainStats[domain].visitCount += 1;
    
    // Category stats
    if (!categoryStats[category]) {
      categoryStats[category] = {
        category,
        totalTime: 0,
        visitCount: 0
      };
    }
    categoryStats[category].totalTime += event.duration;
    categoryStats[category].visitCount += 1;
  });

  // Convert to arrays and sort
  const topDomains = Object.values(domainStats)
    .sort((a, b) => b.totalTime - a.totalTime)
    .slice(0, 10);

  const topCategories = Object.values(categoryStats)
    .sort((a, b) => b.totalTime - a.totalTime);

  // Calculate totals
  const totalTime = events.reduce((sum, event) => sum + event.duration, 0);
  const uniqueDomains = Object.keys(domainStats).length;
  const totalVisits = events.length;
  const averageSessionDuration = totalTime / totalVisits;

  // Colors for charts
  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#84cc16', '#f97316'];

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-2xl font-bold text-gray-900">{formatDuration(totalTime)}</div>
          <div className="text-sm text-gray-500">Total Time</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-2xl font-bold text-gray-900">{uniqueDomains}</div>
          <div className="text-sm text-gray-500">Unique Domains</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-2xl font-bold text-gray-900">{totalVisits}</div>
          <div className="text-sm text-gray-500">Total Visits</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-2xl font-bold text-gray-900">{formatDuration(averageSessionDuration)}</div>
          <div className="text-sm text-gray-500">Avg. Session</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Time by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={topCategories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percent }) => `${category} ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="totalTime"
              >
                {topCategories.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatDuration(Number(value))} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Domains */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Domains by Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topDomains.slice(0, 8)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="domain" 
                angle={-45}
                textAnchor="end"
                height={80}
                fontSize={12}
              />
              <YAxis />
              <Tooltip formatter={(value) => formatDuration(Number(value))} />
              <Bar dataKey="totalTime" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Domains Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Top Domains</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Domain
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Visits
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg. Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topDomains.map((domain) => (
                <tr key={domain.domain}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {domain.domain}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {domain.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDuration(domain.totalTime)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {domain.visitCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDuration(domain.totalTime / domain.visitCount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
