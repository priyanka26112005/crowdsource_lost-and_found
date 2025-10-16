import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx'; 
import HomePage from './components/Homepage.jsx';
import Dashboard from './components/Dashboard.jsx';
import RegistrationPage from './components/Registrationpage.jsx';
import ReportFoundItem from './components/ReportFoundItem.jsx';
import ThingsFoundPage from './components/ThingsFoundPage.jsx'; 

function App() {
  // State to store all found items
  const [foundItems, setFoundItems] = useState([]);

  // Function to add new item
  const handleItemSubmit = (newItem) => {
    setFoundItems(prevItems => [newItem, ...prevItems]);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route 
          path="/report-found" 
          element={<ReportFoundItem onItemSubmit={handleItemSubmit} />} 
        />
        <Route 
          path="/things-found" 
          element={<ThingsFoundPage foundItems={foundItems} />} 
        />
      </Routes>
    </Router>
  );
} 

export default App;