import numpy as np

numbers = np.array([10, 20, 30, 40, 50, 60])

print("First Element:", numbers[0])
print("Last Element:", numbers[-1])
print("Second Element:", numbers[1])

# Slicing
print("First Three Elements:", numbers[0:3])
print("Elements from Index 2:", numbers[2:])
print("Every Second Element:", numbers[::2])
