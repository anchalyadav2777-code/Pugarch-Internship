class Person:

    def show_name(self):
        print("Name: Anchal")


class Employee(Person):

    def show_salary(self):
        print("Salary: 30000")


emp = Employee()

emp.show_name()
emp.show_salary()