
import pandas as pd

data = {
    "Name": ["Anchal", "Rahul", "Priya", "Amit", "Neha"],
    "Department": ["IT", "HR", "IT", "Finance", "HR"],
    "Salary": [30000, 25000, 40000, 35000, 28000]
}

df = pd.DataFrame(data)

print("Department-wise Employee Count:")
print(df.groupby("Department")["Name"].count())

print("\nDepartment-wise Average Salary:")
print(df.groupby("Department")["Salary"].mean())

print("\nDepartment-wise Maximum Salary:")
print(df.groupby("Department")["Salary"].max())

print("\nOverall Statistics:")
print(df["Salary"].describe())
