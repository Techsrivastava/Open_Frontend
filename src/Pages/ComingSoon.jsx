import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const ComingSoon = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E2D33] via-orange-400 to-yellow-300 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mx-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            Coming Soon
          </h1>
          <div className="w-24 h-1 bg-[#0E2D33] mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            We're working hard to bring you something amazing. Stay tuned!
          </p>
          
          {/* Animation */}
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-[#0E2D33] border-t-transparent animate-spin"></div>
            <div className="absolute inset-3 rounded-full border-4 border-orange-400 border-b-transparent animate-spin-reverse"></div>
            <div className="absolute inset-6 rounded-full border-4 border-yellow-300 border-l-transparent animate-spin-slow"></div>
          </div>

          {/* Back to Home Button */}
          <Link 
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0E2D33] text-white rounded-full hover:bg-[#FF7F50] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <FiArrowLeft />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon; 