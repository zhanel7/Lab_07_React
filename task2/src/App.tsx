// Wrapped with ErrorBoundary and retry button
import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Profile = lazy(() => import('./pages/Profile'));

const LoadingSpinner: React.FC = () => (
  <div style={{ textAlign: 'center', padding: '2rem' }}>
    <div className="spinner"></div>
    <p>Loading page...</p>
  </div>
);

const ErrorFallback: React.FC = () => (
  <div style={{ color: 'red' }}>
    <h2>Something went wrong!</h2>
    <p>The page failed to load. Click Try Again to reload.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
        <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
        <Link to="/dashboard" style={{ marginRight: '1rem' }}>Dashboard</Link>
        <Link to="/settings" style={{ marginRight: '1rem' }}>Settings</Link>
        <Link to="/profile" style={{ marginRight: '1rem' }}>Profile</Link>
      </nav>

      <ErrorBoundary fallback={<ErrorFallback />}>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<h1>Home Page</h1>} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;