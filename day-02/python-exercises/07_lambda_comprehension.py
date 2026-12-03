# Lambda function
square = lambda x: x * x

print("Square:", square(5))

# List comprehension
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

squares = [x * x for x in numbers]

print("Squares:", squares)

# Even numbers only
even_numbers = [x for x in numbers if x % 2 == 0]

print("Even numbers:", even_numbers)