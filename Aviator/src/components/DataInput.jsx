import React, { useState } from "react";
import {
  PlusIcon,
  TrashIcon,
  ClockIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

const DataInput = ({ historyData, onAddRecord, onRemoveRecord }) => {
  const [timestamp, setTimestamp] = useState("");
  const [fallNumber, setFallNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (timestamp && fallNumber) {
      onAddRecord({
        timestamp,
        fall_number: parseFloat(fallNumber),
      });
      setTimestamp("");
      setFallNumber("");
    }
  };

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

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <ChartBarIcon className="h-6 w-6 text-blue-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Historical Data</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Timestamp
          </label>
          <div className="relative">
            <ClockIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="datetime-local"
              value={timestamp}
              onChange={(e) => setTimestamp(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Fall Number
          </label>
          <input
            type="number"
            step="0.01"
            value={fallNumber}
            onChange={(e) => setFallNumber(e.target.value)}
            className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="Enter fall number (e.g., 2.1)"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <PlusIcon className="h-4 w-4" />
          <span className="text-sm">Add Record</span>
        </button>
      </form>

      <div className="border-t border-gray-100 pt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-800">Current Data</h3>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">
            {historyData.length} records
          </span>
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto">
          {historyData.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <ChartBarIcon className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm">No historical data yet</p>
              <p className="text-xs text-gray-400">
                Add some records to get started
              </p>
            </div>
          ) : (
            historyData.map((record, index) => (
              <div
                key={index}
                className="group bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="text-sm font-medium text-gray-900">
                        {record.fall_number}
                      </div>
                      <div className="text-xs text-gray-500">
                        {formatDateTime(record.timestamp)}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveRecord(index)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-full transition-all duration-200"
                    title="Remove record"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DataInput;
