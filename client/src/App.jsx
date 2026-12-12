import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Tasks from './pages/Tasks';
import NotFound from './pages/NotFound';

function Layout() {
  const location = useLocation();

  // Helper to dynamically set top navbar title based on route
  const getPageTitle = (path) => {
    switch (path) {
      case '/':
        return 'System Overview & Metrics';
      case '/projects':
        return 'Projects Directory';
      case '/tasks':
        return 'Tasks & Dependencies';
      default:
        return 'TeamSync Vision';
    }
  };

  return (
    <div className="app-container">
      {/* 1. Permanent Left Sidebar */}
      <Sidebar />

      {/* 2. Main Content Container */}
      <div className="main-wrapper">
        <Navbar pageTitle={getPageTitle(location.pathname)} />
        
        {/* 3. Dynamic Page Routing */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
