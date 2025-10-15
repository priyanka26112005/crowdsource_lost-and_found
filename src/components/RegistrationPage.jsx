import React, { useState } from 'react';
import { User, Mail, Lock, Phone, ArrowRight, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    // Validation
    if (!formData.firstName || !formData.lastName || !formData.phoneNumber || 
        !formData.email || !formData.password || !formData.confirmPassword) {
      alert('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // Add your registration logic here
    console.log('Registration:', formData);
    alert('Registration successful! - Connect to your backend');
    
    // Navigate to login or dashboard
    window.location.href = '#login';
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#998a7e] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4">
            Join <span className="text-[#EEF7FF]">LAST HOPE</span>
          </h1>
          <p className="text-xl text-white/90">
            Create your account and start helping the community
          </p>
        </div>

        {/* Registration Card */}
        <div className="bg-[#EEF7FF] rounded-3xl shadow-2xl p-8 md:p-12">
          
          {/* Icon */}
          <div className="text-center mb-8">
            <div className="bg-[#A09080] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-[#070606]">Create Account</h2>
            <p className="text-[#1a1918] mt-2">Fill in your details to get started</p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            
            {/* First Name & Last Name */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#070606] mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                    placeholder="John"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#070606] mb-2">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                    placeholder="Doe"
                  />
                </div>
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-[#070606] mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#070606] mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Password & Confirm Password */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#070606] mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#070606] mb-2">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#A09080]" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-[#B7C4CF] rounded-lg focus:ring-2 focus:ring-[#A09080] focus:border-transparent transition bg-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start space-x-3">
              <input 
                type="checkbox" 
                id="terms"
                className="mt-1 w-4 h-4 text-[#A09080] border-[#B7C4CF] rounded focus:ring-[#A09080]"
              />
              <label htmlFor="terms" className="text-sm text-[#070606]">
                I agree to the <a href="#terms" className="text-[#A09080] hover:text-[#8a7a6a] font-medium">Terms & Conditions</a> and <a href="#privacy" className="text-[#A09080] hover:text-[#8a7a6a] font-medium">Privacy Policy</a>
              </label>
            </div>

            {/* Register Button */}
            <button
              onClick={handleRegister}
              className="w-full bg-[#A09080] hover:bg-[#8a7a6a] text-white font-semibold py-4 rounded-xl transition transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>Create Account</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            {/* Login Link */}
            <div className="text-center pt-4">
              <p className="text-[#1a1918]">
                Already have an account?{' '}
                <button onClick={() => navigate('/')} className="text-[#A09080] hover:text-[#8a7a6a] font-semibold">
                  Log In
                </button>
              </p>
            </div>

          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-white/80 text-sm">
            By creating an account, you join a community dedicated to helping others find their lost items.
          </p>
        </div>

      </div>
    </div>
  );
}