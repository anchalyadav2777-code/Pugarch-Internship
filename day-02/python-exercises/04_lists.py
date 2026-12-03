marks = [75, 80, 65, 90, 85]

print("All marks:", marks)
print("First mark:", marks[0])

marks.append(95)
print("After adding:", marks)

marks.remove(65)
print("After removing:", marks)

print("Highest marks:", max(marks))
print("Lowest marks:", min(marks))
print("Average:", sum(marks) / len(marks))

marks.sort()
print("Sorted marks:", marks)