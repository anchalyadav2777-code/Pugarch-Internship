# Write data into a file
with open("student.txt", "w") as file:
    file.write("Name: Anchal\n")
    file.write("Department: CSE\n")
    file.write("College: COET Akola\n")

# Read data from file
with open("student.txt", "r") as file:
    content = file.read()

print(content)