import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SpacecraftsPage from './pages/SpacecraftsPage';
import SpacecraftPage from './pages/SpacecraftPage';
import ConstructionPage from './pages/ConstructionPage';
import PlanetsPage from './pages/PlanetsPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/spacecrafts" element={<SpacecraftsPage />} />
        <Route path="/spacecrafts/new" element={<ConstructionPage />} />
        <Route path="/spacecrafts/:id" element={<SpacecraftPage />} />
        <Route path="/planets" element={<PlanetsPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
