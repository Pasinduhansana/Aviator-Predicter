from prophet import Prophet
import pandas as pd
from datetime import datetime, timedelta

# Your two previous data points (x, duration in seconds)
previous_slots = [
    {"x": 801.91, "seconds": 80},
    {"x": 1.41, "seconds": 4}
]

# Calculate average x per second rate
avg_rate = sum(slot["x"] / slot["seconds"] for slot in previous_slots) / len(previous_slots)

# Your data string (values)
#data = "3.97x 32.42x 3.85x 1.00x 1.13x 5.94x 1.44x 1.12x 1.22x 4.22x 5.82x 1.81x 2.87x 2.02x 10.85x 8.44x 7.06x 1.17x 1.34x 4.35x 1.48x 1.00x 1.63x 1.50x 4.34x 2.65x 3.47x 3.99x 1.62x 1.01x 2.11x 1.00x 1.15x 1.00x 1.52x 1.03x 4.31x 39.85x 1.37x 1.07x 2.83x 1.04x 1.07x 2.15x 3.29x 3.93x 21.70x 23.03x 1.32x 1.96x 2.13x 41.81x 1.13x 4.48x 1.74x 1.00x 1.19x 1.66x 14.24x 3.32x"
data = "9.70x 4.74x 2.87x 2.75x 1.37x 1.53x 2.49x 1.76x 2.19x 1649.56x 3.10x"

# Convert to float list
numbers = [float(n.replace("x", "")) for n in data.split()]

# Use current time as starting timestamp
current_time = datetime.now()

history_data = []

for i, num in enumerate(numbers):
    history_data.append({
        "timestamp": current_time.strftime("%Y-%m-%d %H:%M:%S"),
        "fall_number": num
    })
    # Increment time: current number + 10 seconds
    if i < len(numbers) - 1:
        current_time += timedelta(seconds=num + 10)

# Prepare dataframe for Prophet
df = pd.DataFrame(history_data)
df['ds'] = pd.to_datetime(df['timestamp'])
df['y'] = df['fall_number']
df = df[['ds', 'y']]

# Train Prophet model
model = Prophet()
model.fit(df)

# Predict next 5 slots, spaced by 10 seconds from last timestamp
last_timestamp = df['ds'].max()
future_times = [last_timestamp + timedelta(seconds=10 * (i + 1)) for i in range(5)]
future_df = pd.DataFrame({'ds': future_times})

forecast = model.predict(future_df)

# Output predictions
for dt, pred in zip(future_times, forecast['yhat']):
    print(f"Predicted fall number at {dt}: {pred:.2f}")
