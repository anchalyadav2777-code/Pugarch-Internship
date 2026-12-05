
import pandas as pd

data = {
    "Name": ["Anchal", "Rahul", "Priya", "Amit", "Neha"],
    "Department": ["IT", "HR", "IT", "Finance", "HR"],
    "Salary": [30000, 25000, 40000, 35000, 28000]
}

df = pd.DataFrame(data)

# Employees from IT department
it_employees = df[df["Department"] == "IT"]

# Employees earning more than 30000
high_salary = df[df["Salary"] > 30000]

# Employees earning 30000 or more
salary_filter = df[df["Salary"] >= 30000]

print("IT Department Employees:")
print(it_employees)

print("\nEmployees with Salary Above 30000:")
print(high_salary)

print("\nEmployees with Salary >= 30000:")
print(salary_filter)
