
import pandas as pd

# Read employee dataset
df = pd.read_csv("employees.csv")

print("===== EMPLOYEE DATA ANALYSIS =====")

# 1. Display dataset
print("\nEmployee Records:")
print(df)

# 2. Total employees
print("\nTotal Employees:", len(df))

# 3. Department-wise employee count
print("\nDepartment-wise Count:")
print(df["department"].value_counts())

# 4. Average salary
print("\nAverage Salary:", df["salary"].mean())

# 5. Highest salary
print("\nHighest Salary:", df["salary"].max())

# 6. Lowest salary
print("\nLowest Salary:", df["salary"].min())

# 7. Employees earning more than 30000
print("\nEmployees Earning Above 30000:")
print(df[df["salary"] > 30000])

# 8. Sort employees by salary
print("\nEmployees Sorted by Salary:")
print(df.sort_values(by="salary", ascending=False))

# 9. Department-wise average salary
print("\nDepartment-wise Average Salary:")
print(df.groupby("department")["salary"].mean())

print("\n===== ANALYSIS COMPLETED =====")
