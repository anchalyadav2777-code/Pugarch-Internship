
import numpy as np

numbers = np.array([50, 10, 40, 20, 30])

print("Original:", numbers)
print("Sorted:", np.sort(numbers))

# Reshape 1D array into 2D array
values = np.arange(1, 10)
matrix = values.reshape(3, 3)

print("Reshaped Matrix:")
print(matrix)
