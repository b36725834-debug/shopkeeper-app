import React from 'react';

const CoverPage = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-orange-100 to-red-50 flex items-center justify-center px-4">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-orange-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-red-200 rounded-full opacity-20 blur-3xl"></div>
      
      <div className="relative z-10 text-center max-w-md w-full">
        {/* Logo/Icon */}
        <div className="mb-8 flex justify-center">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-full p-8 shadow-lg">
            <svg
              className="w-16 h-16 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
        </div>

        {/* Shop Name */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2 leading-tight">
          Sri Laxmi Durga
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-6">
          Kiranam & General Store
        </h2>

        {/* Tagline */}
        <p className="text-gray-600 text-lg mb-8 font-medium">
          Your Trusted Shop Partner
        </p>

        {/* Contact Info */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <p className="text-gray-600 mb-2">📱 Contact Us</p>
          <p className="text-2xl font-bold text-orange-600">9440669391</p>
        </div>

        {/* Decorative badges */}
        <div className="flex justify-center gap-4 mb-12">
          <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">
            ✓ Quality Products
          </div>
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
            ✓ Best Prices
          </div>
        </div>

        {/* Main CTA Button */}
        <button
          onClick={onEnter}
          className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg transform transition hover:scale-105 active:scale-95 text-lg"
        >
          Enter Shop Dashboard →
        </button>

        {/* Footer note */}
        <p className="text-gray-500 text-sm mt-8">
          Manage your store inventory with ease
        </p>
      </div>
    </div>
  );
};

export default CoverPage;
