
import numpy as np

marks = np.array([45, 78, 32, 90, 65, 88, 40])

# Find marks greater than 60
result = marks[marks > 60]

# Find passing marks (40 or above)
passed = marks[marks >= 40]

print("Original Marks:", marks)
print("Marks Above 60:", result)
print("Passing Marks:", passed)
