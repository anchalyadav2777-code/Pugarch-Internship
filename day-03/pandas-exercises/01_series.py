
import pandas as pd

marks = [75, 80, 65, 90, 85]

series = pd.Series(marks)

print("Student Marks:")
print(series)

print("\nFirst Mark:", series[0])
print("Average Marks:", series.mean())
print("Maximum Marks:", series.max())
print("Minimum Marks:", series.min())
