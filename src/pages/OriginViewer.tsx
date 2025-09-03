import { useParams, Link } from 'react-router-dom';
import { useActivityData } from '../hooks/useActivityData';
import { ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';
import WebActivityViewer from '../components/web-activity/WebActivityViewer';
import AFKActivityViewer from '../components/afk-activity/AFKActivityViewer';

export default function OriginViewer() {
  const { origin } = useParams<{ origin: string }>();
  const { data, webActivity, afkActivity, loading, error, refetch } = useActivityData(origin || '');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading activity data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Data</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-y-3">
            <button
              onClick={refetch}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Try Again
            </button>
            <Link
              to="/"
              className="block w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 text-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No data available for origin: {origin}</p>
        </div>
      </div>
    );
  }

  const hostname = data.activity.buckets[Object.keys(data.activity.buckets)[0]]?.hostname || 'Unknown';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link
                to="/"
                className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Activity Data: {origin}
                </h1>
                <p className="text-sm text-gray-500">Hostname: {hostname}</p>
              </div>
            </div>
            <button
              onClick={refetch}
              className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Web Activity Section */}
          {webActivity && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Web Activity</h2>
              <WebActivityViewer webActivity={webActivity} />
            </div>
          )}

          {/* AFK Activity Section */}
          {afkActivity && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">AFK Status</h2>
              <AFKActivityViewer afkActivity={afkActivity} />
            </div>
          )}

          {/* No Data Message */}
          {!webActivity && !afkActivity && (
            <div className="text-center py-12">
              <p className="text-gray-600">No activity data available for this origin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
