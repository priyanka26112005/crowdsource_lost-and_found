import react from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx'; 
import HomePage from './components/Homepage.jsx';
import Dashboard from './components/Dashboard.jsx';
import RegistrationPage from './components/Registrationpage.jsx';




function App() {
  return (
    
    
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<RegistrationPage />} />
      </Routes>
    </Router>
  )
} 

export default App
