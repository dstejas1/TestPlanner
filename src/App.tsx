import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Wizard from './pages/Wizard';
import Setup from './pages/Setup';
import FetchIssues from './pages/FetchIssues';
import Review from './pages/Review';
import TestPlan from './pages/TestPlan';
import { ConnectionProvider } from './context/ConnectionContext';

function App() {
  return (
    <ConnectionProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/test-planner/setup" replace />} />
            <Route path="test-planner" element={<Wizard />}>
              <Route index element={<Navigate to="setup" replace />} />
              <Route path="setup" element={<Setup />} />
              <Route path="fetch" element={<FetchIssues />} />
              <Route path="review" element={<Review />} />
              <Route path="plan" element={<TestPlan />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </ConnectionProvider>
  );
}

export default App;
