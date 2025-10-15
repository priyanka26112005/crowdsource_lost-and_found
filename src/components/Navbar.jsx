import React, { useState } from 'react';
import { Package, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-gradient-to-r from-[#EEF7FF] to-[#EEF7FF] shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
            <Package className="h-8 w-8 text-black" />
            <span className="text-xl font-bold text-black">LAST HOPE</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigate('/')} 
              className="text-black hover:text-[#998a7e] transition"
            >
              Home
            </button>
            <button 
              onClick={() => navigate('/register')} 
              className="text-black hover:text-[#998a7e] transition"
            >
              Register
            </button>
            <button 
              onClick={() => navigate('/')} 
              className="text-black hover:text-[#998a7e] transition"
            >
              Log In
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-black hover:bg-black/10 transition"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-black/10">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => { setMobileMenuOpen(false); navigate('/'); }} 
                className="px-4 py-2 text-black hover:bg-black/10 rounded transition text-left"
              >
                Home
              </button>
              <button 
                onClick={() => { setMobileMenuOpen(false); navigate('/register'); }} 
                className="px-4 py-2 text-black hover:bg-black/10 rounded transition text-left"
              >
                Register
              </button>
              <button 
                onClick={() => { setMobileMenuOpen(false); navigate('/login'); }} 
                className="px-4 py-2 text-black hover:bg-black/10 rounded transition text-left"
              >
                Log In
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
