
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardContent from './components/DashboardContent';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/dashboard" element={<DashboardContent />} />
        <Route path="/dashboard/p/:id" element={<DashboardContent />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
