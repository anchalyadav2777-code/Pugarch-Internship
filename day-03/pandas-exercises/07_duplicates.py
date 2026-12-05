
import pandas as pd

data = {
    "ID": [101, 102, 103, 103, 104],
    "Name": ["Anchal", "Rahul", "Priya", "Priya", "Amit"],
    "Salary": [30000, 25000, 40000, 40000, 35000]
}

df = pd.DataFrame(data)

print("Original Data:")
print(df)

print("\nDuplicate Records:")
print(df[df.duplicated()])

print("\nTotal Duplicates:", df.duplicated().sum())

# Remove duplicate rows
df = df.drop_duplicates()

print("\nData After Removing Duplicates:")
print(df)
