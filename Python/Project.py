class Student:
    def __init__(self,student_id,name, age, marks):
        self.student_id,=student_id,
        self.name=name
        self.age=age
        self.marks=marks
    def display(self):
        print("Student Id",self.student_id,)
        print("Student Name",self.name)
        print("Student Age",self.age)
        print("Student Marks",self.marks)

    def calculate_grade(self):
        if self.marks >= 90:
            return "A+"
        elif self.marks >= 80:
            return "A"
        elif self.marks >= 70:
            return "B"
        elif self.marks >= 60:
            return "C"
        elif self.marks >= 50:
            return "D"
        else:
            return "F"

class StudentManagementSystem:

    def __init__(self):
        # Dictionary to store student records
        self.students = {}
    def add_student(self):
        try:
            student_id = int(input("Enter Student ID: "))

            if student_id in self.students:
                raise ValueError("Student ID already exists!")

            name = input("Enter Student Name: ").strip()

            if not name:
                raise ValueError("Name cannot be empty!")

            age = int(input("Enter Student Age: "))

            if age <= 0:
                raise ValueError("Age must be greater than 0!")

            marks = float(input("Enter Student Marks: "))

            if marks < 0 or marks > 100:
                raise ValueError("Marks must be between 0 and 100!")

            student = Student(student_id, name, age, marks)

            self.students[student_id] = student

            print("\nStudent added successfully!")

        except ValueError as e:
            print("Error:", e)
  # Display all students
    def display_all_students(self):
        if not self.students:
            print("\nNo student records found.")
            return

        print("\n===== All Student Records =====")

        for student in self.students.values():
            student.display_details()

    # Search student using ID
    def search_student(self):
        try:
            student_id = int(input("Enter Student ID to search: "))

            if student_id not in self.students:
                raise KeyError("Student ID not found!")

            self.students[student_id].display_details()

        except ValueError:
            print("Error: Please enter a valid numeric ID.")

        except KeyError as e:
            print("Error:", e)

    # Update student marks
    def update_marks(self):
        try:
            student_id = int(input("Enter Student ID: "))

            if student_id not in self.students:
                raise KeyError("Student ID not found!")

            marks = float(input("Enter new marks: "))

            if marks < 0 or marks > 100:
                raise ValueError("Marks must be between 0 and 100!")

            self.students[student_id].marks = marks

            print("Student marks updated successfully!")

        except ValueError as e:
            print("Error:", e)

        except KeyError as e:
            print("Error:", e)

    # Delete student record
    def delete_student(self):
        try:
            student_id = int(input("Enter Student ID to delete: "))

            if student_id not in self.students:
                raise KeyError("Student ID not found!")

            del self.students[student_id]

            print("Student record deleted successfully!")

        except ValueError:
            print("Error: Please enter a valid numeric ID.")

        except KeyError as e:
            print("Error:", e)

    # Display student with highest marks
    def highest_marks_student(self):
        if not self.students:
            print("\nNo student records available.")
            return

        highest_student = max(
            self.students.values(),
            key=lambda student: student.marks
        )

        print("\n===== Topper Student =====")
        highest_student.display_details()

    # Main menu
    def menu(self):

        while True:
            print("\n========== STUDENT MANAGEMENT SYSTEM ==========")
            print("1. Add New Student")
            print("2. Display All Students")
            print("3. Search Student")
            print("4. Update Student Marks")
            print("5. Delete Student")
            print("6. Display Student with Highest Marks")
            print("7. Exit")

            try:
                choice = int(input("\nEnter your choice: "))

                if choice == 1:
                    self.add_student()

                elif choice == 2:
                    self.display_all_students()

                elif choice == 3:
                    self.search_student()

                elif choice == 4:
                    self.update_marks()

                elif choice == 5:
                    self.delete_student()

                elif choice == 6:
                    self.highest_marks_student()

                elif choice == 7:
                    print("\nThank you for using Student Management System!")
                    break

                else:
                    print("Invalid choice! Please select between 1 and 7.")

            except ValueError:
                print("Error: Please enter a valid number.")


# Main program execution
if __name__ == "__main__":
    system = StudentManagementSystem()
    system.menu()
