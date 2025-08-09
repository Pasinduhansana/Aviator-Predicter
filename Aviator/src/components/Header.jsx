import React from "react";

const Header = () => {
  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-white/20 shadow-lg">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Aviator Prediction System
          </h1>
          <p className="text-slate-600 text-sm md:text-base font-medium">
            Advanced time series forecasting with Prophet Machine Learning
          </p>
          <div className="mt-4 flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-slate-500">
              Prophet ML Model Active
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
