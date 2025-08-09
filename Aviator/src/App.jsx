import React, { useState } from "react";
import Header from "./components/Header";
import DataInput from "./components/DataInput";
import PredictionInput from "./components/PredictionInput";
import Results from "./components/Results";

function App() {
  const [historyData, setHistoryData] = useState([
    { timestamp: "2025-08-08T10:15:30", fall_number: 2.1 },
    { timestamp: "2025-08-08T14:22:10", fall_number: 1.2 },
    { timestamp: "2025-08-09T09:05:42", fall_number: 3.4 },
  ]);

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const addHistoryRecord = (record) => {
    setHistoryData([...historyData, record]);
  };

  const removeHistoryRecord = (index) => {
    setHistoryData(historyData.filter((_, i) => i !== index));
  };

  const makePrediction = async (targetTimestamp) => {
    setLoading(true);
    try {
      // Simulate API call to Python backend
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const simulatedPrediction = simulateProphetPrediction(
        historyData,
        targetTimestamp
      );
      setPrediction({
        targetTimestamp,
        predictedValue: simulatedPrediction,
        confidence: 0.85 + Math.random() * 0.1,
      });
    } catch (error) {
      console.error("Prediction error:", error);
    } finally {
      setLoading(false);
    }
  };

  const simulateProphetPrediction = (data, timestamp) => {
    if (data.length === 0) return 0;
    const avg =
      data.reduce((sum, item) => sum + item.fall_number, 0) / data.length;
    const trend = (Math.random() - 0.5) * 0.8;
    const seasonality = Math.sin(Date.parse(timestamp) / 86400000) * 0.3;
    return Math.max(0.1, avg + trend + seasonality);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <DataInput
              historyData={historyData}
              onAddRecord={addHistoryRecord}
              onRemoveRecord={removeHistoryRecord}
            />
          </div>
          <div className="space-y-6">
            <PredictionInput onPredict={makePrediction} loading={loading} />
            <Results prediction={prediction} historyData={historyData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
