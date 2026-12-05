
import pandas as pd

data = {
    "Name": ["Anchal", "Rahul", "Priya", "Amit"],
    "Department": ["IT", "HR", "IT", "Finance"],
    "Salary": [30000, 25000, 40000, 35000]
}

df = pd.DataFrame(data)

print("Employee Data:")
print(df)

print("\nColumn Names:")
print(df.columns)

print("\nFirst Two Records:")
print(df.head(2))

print("\nData Information:")
df.info()
