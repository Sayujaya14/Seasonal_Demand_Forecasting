from DataTraining.storage import retrieve_data
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

import json

# Retrieve data
lis1 = retrieve_data(path=r'DB',category='CPU',tablename='Data',StartDate= None,EndDate= None)
lis1 = json.loads(lis1)

lis2 = retrieve_data('DB', 'MotherBoard', 'Forecast')
lis2 = json.loads(lis2)

# Convert the list of dictionaries to a DataFrame
df1 = pd.DataFrame(lis1)
df2 = pd.DataFrame(lis2)

# Convert OrderDate to datetime
df1['OrderDate'] = pd.to_datetime(df1['OrderDate'])

# Plot the data using Seaborn
plt.figure(figsize=(10, 6))

plt.plot(df1['OrderItemQty'])
plt.plot(df2['OrderItemQty'])
# Set plot labels and title
plt.xlabel('Order Date')
plt.ylabel('Order Item Quantity')
plt.title('Order Item Quantity Over Time')

# Show the plot
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()
