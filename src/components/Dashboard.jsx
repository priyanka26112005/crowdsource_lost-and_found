import React from 'react';
import { AlertCircle, CheckCircle, Search, Package, Users, Link2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  

  // const handleFoundItemClick = () => {
  //   console.log('Navigate to report found item page');
  //   // In your app: navigate('/report-found');
  // };
  // const handleLostItemClick = () => {
  //   // console.log('Navigate to report lost item page');
  //   navigate('/report-lost');
  // };

  const handleBrowseItems = () => {
    console.log('Navigate to browse all items page');
    // In your app: navigate('/browse');
  };

  return (
    <div className="min-h-screen bg-[#998a7e]">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Welcome to Your Dashboard</h1>
          <p className="text-xl text-white/90">What would you like to do today?</p>
        </div>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-6xl mx-auto">
          {/* Lost Something */}
          <div className="bg-[#EEF7FF] rounded-2xl shadow-2xl p-8 transform transition hover:scale-105 hover:shadow-3xl">
            <div className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#6f6258] to-[#5a5048] flex items-center justify-center mb-6 shadow-xl border-4 border-white/20">
                <AlertCircle className="h-16 w-16 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-[#070606] mb-3">I Lost Something</h2>
              <p className="text-[#1a1918] mb-6">Report your lost item and let the community help you find it</p>
              <button
                onClick={() => navigate('/things-found')}
                className="w-full bg-[#5a5048] hover:bg-[#8a7a6a] text-white font-semibold py-4 rounded-lg transition transform hover:scale-105 shadow-lg"
              >
                Report Lost Item
              </button>
            </div>
          </div>

          {/* Found Something */}
          <div className="bg-[#EEF7FF] rounded-2xl shadow-2xl p-8 transform transition hover:scale-105 hover:shadow-3xl">
            <div className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#6f6258] to-[#5a5048] flex items-center justify-center mb-6 shadow-xl border-4 border-white/20">
                <CheckCircle className="h-16 w-16 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-[#070606] mb-3">I Found Something</h2>
              <p className="text-[#1a1918] mb-6">Help someone reunite with their lost belongings</p>
              <button
                onClick={() => navigate('/report-found')}
                className="w-full bg-[#5a5048] hover:bg-[#8a7a6a] text-white font-semibold py-4 rounded-lg transition transform hover:scale-105 shadow-lg"
              >
                Report Found Item
              </button>
            </div>
          </div>
        </div>

        {/* Browse All Items
        <div className="text-center mb-12">
          <button
            onClick={handleBrowseItems}
            className="inline-flex items-center space-x-2 bg-[#EEF7FF] hover:bg-white text-[#A09080] font-semibold py-3 px-8 rounded-lg transition transform hover:scale-105 shadow-lg"
          >
            <Search className="h-5 w-5" />
            <span>Browse All Items</span>
          </button>
        </div> */}

        {/* Stats
        <div className="bg-[#EEF7FF] rounded-2xl shadow-xl p-8">
          <h3 className="text-3xl font-bold text-[#070606] text-center mb-8">Community Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-[#A09080] to-[#8a7a6a] rounded-xl shadow-lg">
              <Package className="h-12 w-12 text-white mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">1,234</div>
              <div className="text-white/90 font-medium">Items Reported</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-[#6f6258] to-[#5a5048] rounded-xl shadow-lg">
              <Link2 className="h-12 w-12 text-white mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">892</div>
              <div className="text-white/90 font-medium">Items Reunited</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-[#A09080] to-[#8a7a6a] rounded-xl shadow-lg">
              <Users className="h-12 w-12 text-white mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">567</div>
              <div className="text-white/90 font-medium">Active Helpers</div>
            </div>
          </div>
        </div> */}

        <div className="text-center mt-12">
          <blockquote className="text-white/90 text-lg italic">
            "In a world where things get lost, be someone who helps them get found."
          </blockquote>
        </div>
      </div>
    </div>
  );
}
