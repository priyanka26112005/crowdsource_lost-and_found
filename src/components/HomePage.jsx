import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ Import for navigation
import { Package, Mail, Lock, ArrowRight, Search, Users, Link2 } from 'lucide-react';
import RegistrationPage from './Registrationpage';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const navigate = useNavigate(); // ✅ Initialize navigate hook

  // ✅ Handle login
  const handleLogin = () => {
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }

    console.log('Login:', { email, password });

    // ✅ Navigate to dashboard page
    navigate('/dashboard');
  };

  const handleForgotPassword = () => {
    alert('Forgot Password functionality - Connect to your backend');
  };

  const handleSignUp = () => {
    setCurrentPage('register');
  };

  // 🧩 Demo Register Page
  if (currentPage === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#998a7e] to-[#8a7a6a] flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-2xl w-full text-center">
          <div className="bg-[#A09080] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#070606] mb-4">Register Page</h1>
          <p className="text-gray-600 mb-8">
            In your actual app with React Router, this would be your Register component at /register route.
          </p>
          <button
            onClick={() => setCurrentPage('home')}
            className="bg-[#A09080] hover:bg-[#8a7a6a] text-white font-semibold py-3 px-8 rounded-lg transition transform hover:scale-105"
          >
            Back to Login (Demo)
          </button>
        </div>
      </div>
    );
  }

  // 🧩 Home/Login Page
  return (
    <div className="min-h-screen bg-[#998a7e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center min-h-[80vh]">

          {/* Left Side - Welcome Content */}
          <div className="text-white space-y-6">
            <h2 className="text-5xl font-bold leading-tight">
              Welcome to Our<br />
              <span className="text-[#EEF7FF]">Lost & Found</span><br />
              Community
            </h2>

            <div className="grid grid-cols-3 gap-6 pt-6">
              {[
                { icon: Search, title: 'Report Lost Items', text: 'Quickly report your lost belongings and let the community help you find them.' },
                { icon: Users, title: 'Help Others', text: 'Found something? Post it here and make someone\'s day brighter.' },
                { icon: Link2, title: 'Connect & Reunite', text: 'Join our community of helpful people making a difference.' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-3">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#6f6258] to-[#6f6258] flex items-center justify-center shadow-xl border-4 border-white/20">
                    <item.icon className="h-12 w-12 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                    <p className="text-sm text-white/90">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Login Card */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-[#EEF7FF] rounded-2xl shadow-2xl p-8 w-full max-w-md">
              <div className="text-center mb-8">
                <div className="bg-[#A09080] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#070606]">Log In</h3>
                <p className="text-[#1a1918] mt-2">Access your account</p>
              </div>

              <div className="space-y-5">
                {/* Email Input */}
                <div>
                  <label className="block text-sm font-medium text-[#070606] mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                      placeholder="your@email.com"
                      onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-sm font-medium text-[#070606] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                      placeholder="••••••••"
                      onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>
                </div>

                {/* Remember / Forgot */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center cursor-pointer">
                    <input type="checkbox" className="mr-2 w-4 h-4 text-[#A09080]" />
                    <span className="text-[#070606]">Remember me</span>
                  </label>
                  <button
                    onClick={handleForgotPassword}
                    className="text-[#A09080] hover:text-[#8a7a6a] font-medium"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button */}
                <button
                  onClick={handleLogin}
                  className="w-full bg-[#A09080] hover:bg-[#8a7a6a] text-white font-semibold py-3 rounded-lg transition transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>Log In</span>
                  <ArrowRight className="h-5 w-5" />
                </button>

                {/* Sign Up Button */}
                <div className="text-center pt-4">
                  <p className="text-[#1a1918]">
                    Don't have an account?{' '}
                    <button
                      onClick={() => navigate('/register')}
                      className="text-[#A09080] hover:text-[#8a7a6a] font-semibold"
                    >
                      Sign Up
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
