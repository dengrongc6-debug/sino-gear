import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import App from './App';
import NewsDetail from './components/NewsDetail';

const AppRouter: React.FC = () => {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/news/:newsId" element={<NewsDetail />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
};

export default AppRouter;