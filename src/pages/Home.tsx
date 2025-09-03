import { Activity, Globe, Clock, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-600 rounded-full shadow-lg">
              <Activity className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            ActivityWatch Viewer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Analyze and explore your ActivityWatch data with powerful filtering, 
            search, and visualization tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-green-100 rounded-lg mr-4">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">Web Activity</h2>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Track your browsing patterns, time spent on different websites, 
              and analyze your online behavior with detailed insights.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                URL and domain filtering
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Time-based analysis
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Tab count tracking
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Incognito mode detection
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-orange-100 rounded-lg mr-4">
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">AFK Status</h2>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Monitor your away-from-keyboard periods and active work sessions 
              to understand your productivity patterns and focus time.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                Active vs. AFK periods
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                Session duration analysis
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                Productivity insights
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                Time distribution charts
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-10">
          <div className="flex items-center justify-center mb-8">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-3xl font-semibold text-gray-900">Get Started</h2>
          </div>
          <p className="text-gray-600 text-center mb-8 text-lg">
            Enter your ActivityWatch origin identifier to start exploring your data:
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex shadow-lg rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder="e.g., daridev-lite"
                className="flex-1 px-6 py-4 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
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
                className="px-8 py-4 bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-lg transition-colors duration-200"
              >
                View Data
              </button>
            </div>
            <p className="text-sm text-gray-500 text-center mt-4">
              Your data will be fetched from the ActivityWatch API
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
