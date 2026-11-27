import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import HistoricalData from './pages/HistoricalData';
import SalesAnalysis from './pages/SalesAnalysis';
import SalesForecasting from './pages/SalesForecasting';
import BusinessInsights from './pages/BusinessInsights';

export default function App() {
  return (
    <Router>
      <div className="app-layout">
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="main-wrapper">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/historical-data" element={<HistoricalData />} />
            <Route path="/analysis" element={<SalesAnalysis />} />
            <Route path="/forecasting" element={<SalesForecasting />} />
            <Route path="/insights" element={<BusinessInsights />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
