import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import App from './App';
import NewsDetail from './components/NewsDetail';
import About from './pages/About';
import VehicleCatalog from './pages/VehicleCatalog';
import VehicleDetail from './pages/VehicleDetail';
import ExportProcess from './pages/ExportProcess';
import NewsList from './pages/NewsList';

const AppRouter: React.FC = () => {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/news/:newsId" element={<NewsDetail />} />
          <Route path="/news" element={<NewsList />} />
          <Route path="/about" element={<About />} />
          <Route path="/catalog" element={<VehicleCatalog />} />
          <Route path="/vehicle/:vehicleId" element={<VehicleDetail />} />
          <Route path="/export-process" element={<ExportProcess />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
};

export default AppRouter;