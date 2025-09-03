import { Link } from 'react-router-dom';
import { Activity, Globe, Clock, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Activity className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ActivityWatch Viewer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Analyze and explore your ActivityWatch data with powerful filtering, 
            search, and visualization tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <Globe className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Web Activity</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Track your browsing patterns, time spent on different websites, 
              and analyze your online behavior.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• URL and domain filtering</li>
              <li>• Time-based analysis</li>
              <li>• Tab count tracking</li>
              <li>• Incognito mode detection</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <Clock className="h-8 w-8 text-orange-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">AFK Status</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Monitor your away-from-keyboard periods and active work sessions 
              to understand your productivity patterns.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Active vs. AFK periods</li>
              <li>• Session duration analysis</li>
              <li>• Productivity insights</li>
              <li>• Time distribution charts</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center justify-center mb-6">
            <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">Get Started</h2>
          </div>
          <p className="text-gray-600 text-center mb-6">
            Enter your ActivityWatch origin identifier to start exploring your data:
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex">
              <input
                type="text"
                placeholder="e.g., daridev-lite"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    const target = e.target as HTMLInputElement;
                    if (target.value.trim()) {
                      window.location.href = `/${target.value.trim()}`;
                    }
                  }
                }}
              />
              <button
                onClick={(e) => {
                  const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement;
                  if (input.value.trim()) {
                    window.location.href = `/${input.value.trim()}`;
                  }
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                View Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
