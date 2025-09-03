import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import OriginViewer from './pages/OriginViewer';
import ErrorBoundary from './components/common/ErrorBoundary';
import './index.css';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/:origin" element={<OriginViewer />} />
          </Routes>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
