class Student:
    def __init__(self, roll_no, name, grade):
        self.roll_no = roll_no  
        self.name = name        
        self.grade = grade      

    def display(self):
        return f"Roll No: {self.roll_no} | Name: {self.name} | Grade: {self.grade}"

class Database:
    def __init__(self):
        self.database = {} 

    def add(self, roll, name, grade):
    
        new_student = Student(roll, name, grade)
        self.database[roll] = new_student
        print("Record Saved Successfully!")

    def show_all(self):
        if not self.database:
            print("No one record available")
            return
        for s in self.database.values():
            print(s.display())


sms = Database()
while True:
    print("\n1. Add Student | 2. Show All | 3. Exit")
    choice = input("Select Any One Option (1/2/3): ")
    
    if choice == '1':
        r = input("Roll No: ")
        n = input("Name: ")
        g = input("Grade: ")
        sms.add(r, n, g)
    elif choice == '2':
        sms.show_all()
    elif choice == '3':
        print("Thank You for Using Our System!")
        break
