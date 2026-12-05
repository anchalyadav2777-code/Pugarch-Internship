
import pandas as pd

data = {
    "Name": ["Anchal", "Rahul", None, "Amit", "Neha"],
    "Department": ["IT", "HR", "IT", None, "HR"],
    "Salary": [30000, 25000, 40000, None, 28000]
}

df = pd.DataFrame(data)

print("Original Data:")
print(df)

print("\nMissing Values:")
print(df.isnull().sum())

# Replace missing names and departments
df["Name"] = df["Name"].fillna("Unknown")
df["Department"] = df["Department"].fillna("Not Assigned")

# Replace missing salary with average salary
df["Salary"] = df["Salary"].fillna(df["Salary"].mean())

print("\nCleaned Data:")
print(df)

print("\nMissing Values After Cleaning:")
print(df.isnull().sum())
