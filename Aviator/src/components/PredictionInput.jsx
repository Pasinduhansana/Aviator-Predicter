import React, { useState } from "react";
import { SparklesIcon, ClockIcon } from "@heroicons/react/24/outline";

const PredictionInput = ({ onPredict, loading }) => {
  const [targetTimestamp, setTargetTimestamp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (targetTimestamp) {
      onPredict(targetTimestamp);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <SparklesIcon className="h-6 w-6 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Make Prediction</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Target Timestamp
          </label>
          <div className="relative">
            <ClockIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="datetime-local"
              value={targetTimestamp}
              onChange={(e) => setTargetTimestamp(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-green-50/30"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Select a future timestamp to predict the fall number
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full flex items-center justify-center space-x-2 font-medium py-3 px-4 rounded-lg transition-all duration-200 transform focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
            loading
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 hover:scale-105 text-white"
          }`}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-500 border-t-transparent"></div>
              <span className="text-sm text-gray-600">Predicting...</span>
            </>
          ) : (
            <>
              <SparklesIcon className="h-4 w-4" />
              <span className="text-sm">Predict Fall Number</span>
            </>
          )}
        </button>
      </form>

      {/* Prophet ML Info */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">i</span>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-800">
              Prophet ML Model
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              Using Facebook's Prophet for time series forecasting with
              automatic trend and seasonality detection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionInput;
