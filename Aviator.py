from prophet import Prophet
import pandas as pd
from datetime import datetime

# Example history
history_data = [
    {"timestamp": "2025-08-08 10:15:30", "fall_number": 425},
    {"timestamp": "2025-08-08 14:22:10", "fall_number": 512},
    {"timestamp": "2025-08-09 09:05:42", "fall_number": 390},
]

# Convert to DataFrame for Prophet
df = pd.DataFrame(history_data)
df['timestamp'] = pd.to_datetime(df['timestamp'])
df.rename(columns={'timestamp': 'ds', 'fall_number': 'y'}, inplace=True)

# Create and fit model
model = Prophet()
model.fit(df)

# Prediction for specific timestamp
future_time = pd.DataFrame({'ds': [pd.to_datetime("2025-08-10 10:15:30")]})
forecast = model.predict(future_time)

# Result
predicted_value = forecast['yhat'].values[0]
print(f"Predicted fall number at target time: {predicted_value}")
