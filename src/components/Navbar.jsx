import React from 'react'
import { useState } from 'react';
import { Package, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return(
    <nav className="bg-gray-900 shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Package className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold text-white">LAST HOPE</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-300 hover:text-white transition">
              Home
            </a>
            <a href="#register" className="text-gray-300 hover:text-white transition">
              Register
            </a>
            <a href="#login" className="text-gray-300 hover:text-white transition">
              Log In
            </a>
          </div>

          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-gray-800 transition"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3">
              <a 
                href="#home" 
                className="px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded transition"
              >
                Home
              </a>
              <a 
                href="#register" 
                className="px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded transition"
              >
                Register
              </a>
              <a 
                href="#login" 
                className="px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded transition"
              >
                Log In
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}