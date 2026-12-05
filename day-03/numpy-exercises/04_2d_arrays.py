import numpy as np

matrix = np.array([
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
])

print("Matrix:")
print(matrix)

print("Shape:", matrix.shape)
print("Dimensions:", matrix.ndim)

print("First Row:", matrix[0])
print("Second Column:", matrix[:, 1])
print("Element at Row 2, Column 3:", matrix[1, 2])
