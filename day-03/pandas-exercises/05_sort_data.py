
import pandas as pd

data = {
    "Name": ["Anchal", "Rahul", "Priya", "Amit"],
    "Salary": [30000, 25000, 40000, 35000]
}

df = pd.DataFrame(data)

# Sort by salary ascending
ascending = df.sort_values(by="Salary")

# Sort by salary descending
descending = df.sort_values(by="Salary", ascending=False)

# Sort by name
name_sort = df.sort_values(by="Name")

print("Salary - Low to High:")
print(ascending)

print("\nSalary - High to Low:")
print(descending)

print("\nAlphabetical Order:")
print(name_sort)
