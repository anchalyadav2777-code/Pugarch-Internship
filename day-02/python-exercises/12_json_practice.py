import json

employee = {
    "id": 101,
    "name": "Anchal",
    "department": "IT",
    "salary": 30000
}

# Store JSON data
with open("employee.json", "w") as file:
    json.dump(employee, file, indent=4)

# Read JSON data
with open("employee.json", "r") as file:
    data = json.load(file)

print("Employee Details:")
print(data)
print("Employee Name:", data["name"])