import React from "react";
import {
  TrophyIcon,
  ChartBarIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

const Results = ({ prediction, historyData }) => {
  const formatDateTime = (dateTimeString) => {
    return new Date(dateTimeString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const getStatistics = () => {
    if (historyData.length === 0) return null;

    const values = historyData.map((item) => item.fall_number);
    const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const variance =
      values.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) /
      values.length;
    const stdDev = Math.sqrt(variance);

    return { avg, min, max, stdDev };
  };

  const stats = getStatistics();

  return (
    <div className="space-y-6">
      {prediction && (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <TrophyIcon className="h-6 w-6" />
                <h2 className="text-xl font-semibold">Prediction Result</h2>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-xs font-semibold">
                  {Math.round(prediction.confidence * 100)}% confidence
                </span>
              </div>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold mb-2">
                {prediction.predictedValue.toFixed(3)}
              </div>
              <div className="text-sm opacity-90">Predicted Fall Number</div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center space-x-2 text-gray-600">
              <CalendarIcon className="h-4 w-4" />
              <span className="text-sm">Target Time:</span>
              <span className="text-sm font-medium text-gray-800">
                {formatDateTime(prediction.targetTimestamp)}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-lg font-semibold text-gray-800">
                  {prediction.predictedValue.toFixed(2)}
                </div>
                <div className="text-xs text-gray-500">Rounded Value</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-lg font-semibold text-blue-600">
                  ±{(prediction.predictedValue * 0.1).toFixed(2)}
                </div>
                <div className="text-xs text-gray-500">Margin of Error</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {stats && (
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-purple-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">
              Data Statistics
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {stats.avg.toFixed(2)}
              </div>
              <div className="text-xs font-medium text-blue-700">Average</div>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
              <div className="text-2xl font-bold text-green-600 mb-1">
                {stats.min.toFixed(2)}
              </div>
              <div className="text-xs font-medium text-green-700">Minimum</div>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200">
              <div className="text-2xl font-bold text-red-600 mb-1">
                {stats.max.toFixed(2)}
              </div>
              <div className="text-xs font-medium text-red-700">Maximum</div>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
              <div className="text-2xl font-bold text-purple-600 mb-1">
                {stats.stdDev.toFixed(2)}
              </div>
              <div className="text-xs font-medium text-purple-700">Std Dev</div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Data Range:</span>
              <span className="font-medium text-gray-800">
                {(stats.max - stats.min).toFixed(2)}
              </span>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, (stats.avg / stats.max) * 100)}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {!prediction && !stats && (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center text-gray-500">
            <SparklesIcon className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              Ready for Predictions
            </h3>
            <p className="text-sm text-gray-500">
              Add some historical data and make your first prediction to see
              results here.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
