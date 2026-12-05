
import pandas as pd

data = {
    "Name": ["Anchal", "Rahul", "Priya", "Amit"],
    "Salary": [30000, 25000, 40000, 35000]
}

df = pd.DataFrame(data)

# Add a new column
df["Annual_Salary"] = df["Salary"] * 12

# Add a bonus column
df["Bonus"] = df["Salary"] * 0.10

print("Updated Employee Data:")
print(df)

# Save as CSV
df.to_csv("updated_employees.csv", index=False)

print("\nData saved successfully!")
