number = int(input("Enter a number: "))

if number % 2 == 0:
    print("Even number")
else:
    print("Odd number")

if number > 0:
    print("Positive number")
elif number < 0:
    print("Negative number")
else:
    print("Zero")