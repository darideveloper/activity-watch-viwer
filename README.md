# ActivityWatch Viewer

A modern React application for viewing and analyzing ActivityWatch data with powerful filtering, search, and visualization capabilities.

## Features

### 🌐 Web Activity Analysis
- **Comprehensive Web Tracking**: View all your browser activity with detailed information
- **Advanced Filtering**: Filter by domain, time range, duration, incognito mode, and audio status
- **Real-time Search**: Search through URLs, titles, and domains
- **Visual Analytics**: Interactive charts showing time distribution by category and domain
- **Security Indicators**: Visual indicators for HTTPS/HTTP, incognito mode, and audio status

### ⏰ AFK Status Monitoring
- **Activity Timeline**: Track your active vs. away-from-keyboard periods
- **Productivity Insights**: Understand your work patterns and focus time
- **Statistical Overview**: View total active time, AFK time, and percentages

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Theme Ready**: Clean, modern interface with Tailwind CSS
- **Interactive Components**: Smooth animations and hover effects
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd activity-watch-viwer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Usage

1. **Home Page**: Enter your ActivityWatch origin identifier (e.g., `daridev-lite`)
2. **Dynamic Routing**: Navigate to `/{origin}` to view specific activity data
3. **Web Activity**: 
   - Use filters to narrow down results
   - Switch between list view and statistics
   - Click on URLs to open them in new tabs
4. **AFK Activity**: View your productivity patterns and time distribution

## API Integration

The application connects to your ActivityWatch API endpoint:
```
GET https://services.darideveloper.com/activity-watch/logs/{origin}/
```

### Expected Data Format

The API should return ActivityWatch data in the following format:

```json
{
  "activity": {
    "buckets": {
      "aw-watcher-web-brave_daridev-lite": {
        "id": "aw-watcher-web-brave_daridev-lite",
        "type": "web.tab.current",
        "events": [
          {
            "data": {
              "url": "https://example.com",
              "title": "Example Page",
              "audible": false,
              "tabCount": 4,
              "incognito": false
            },
            "duration": 120.5,
            "timestamp": "2025-09-03T15:55:08.136000+00:00"
          }
        ]
      },
      "aw-watcher-afk_daridev-lite": {
        "id": "aw-watcher-afk_daridev-lite",
        "type": "afkstatus",
        "events": [
          {
            "data": {
              "status": "not-afk"
            },
            "duration": 3600,
            "timestamp": "2025-09-03T15:55:08.136000+00:00"
          }
        ]
      }
    }
  }
}
```

## Project Structure

```
src/
├── components/
│   ├── web-activity/          # Web activity components
│   ├── afk-activity/          # AFK activity components
│   └── common/                # Shared components
├── hooks/                     # Custom React hooks
├── pages/                     # Page components
├── services/                  # API services
├── types/                     # TypeScript type definitions
├── utils/                     # Utility functions
└── styles/                    # CSS styles
```

## Technologies Used

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Axios** - HTTP client
- **date-fns** - Date manipulation library
- **Lucide React** - Beautiful icons

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
