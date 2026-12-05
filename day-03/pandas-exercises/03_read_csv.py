
import pandas as pd

df = pd.read_csv("employees.csv")

print("Complete Dataset:")
print(df)

print("\nFirst Five Records:")
print(df.head())

print("\nLast Five Records:")
print(df.tail())

print("\nTotal Rows and Columns:")
print(df.shape)

print("\nDataset Information:")
print(df.info())
