number = int(input("Enter a number: "))

for i in range(1, 11):
    print(number, "x", i, "=", number * i)


for i in range(1, 11):
    print(i)

total = 0

for i in range(1, 11):
    total += i

print("Total:", total)