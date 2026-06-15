import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import DestinationExplorer from './pages/DestinationExplorer';
import DestinationDetails from './pages/DestinationDetails';
import RecommendationPage from './pages/RecommendationPage';
import Preloader from './components/Preloader';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [isAppReady, setIsAppReady] = useState(false);

  console.log("God's Own Guide: App Logic Initializing...");

  return (
    <AuthProvider>
      <AnimatePresence mode="wait">
        {!isAppReady ? (
          <Preloader key="preloader" onComplete={() => setIsAppReady(true)} />
        ) : (
          <Router key="app-router">
            <div className="min-h-screen bg-white text-slate-900">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/explore" element={<DestinationExplorer />} />
                  <Route path="/destination/:id" element={<DestinationDetails />} />
                  <Route path="/recommendations" element={<RecommendationPage />} />
                </Routes>
              </main>
            </div>
          </Router>
        )}
      </AnimatePresence>
    </AuthProvider>
  );
}

export default App;
