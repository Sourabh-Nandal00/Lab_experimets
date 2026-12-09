// Array of student enrollment objects

const enrollments = [
  {
    studentName: "Arun",
    rollNumber: "101",
    courseName: "JavaScript",
    department: "CSE",
    status: "Enrolled",
  },

  {
    studentName: "Priya",
    rollNumber: "102",
    courseName: "React JS",
    department: "CSE",
    status: "Enrolled",
  },

  {
    studentName: "Kumar",
    rollNumber: "103",
    courseName: "JavaScript",
    department: "CSE",
    status: "Pending",
  },

  {
    studentName: "Divya",
    rollNumber: "104",
    courseName: "Python",
    department: "IT",
    status: "Enrolled",
  },

  {
    studentName: "Ravi",
    rollNumber: "105",
    courseName: "Python",
    department: "IT",
    status: "Enrolled",
  },
];

// Get HTML elements

const departmentSelect = document.getElementById("department");
const studentRecords = document.getElementById("studentRecords");
const jsStudents = document.getElementById("jsStudents");
const totalEnrolled = document.getElementById("totalEnrolled");

// Function to display student details

function displayStudents() {
  const selectedDepartment = departmentSelect.value;

  // Using filter() to select department

  let filteredStudents = enrollments.filter(function (student) {
    if (selectedDepartment === "All") {
      return true;
    }

    return student.department === selectedDepartment;
  });

  // Display student records

  studentRecords.innerHTML = "";

  filteredStudents.forEach(function (student) {
    studentRecords.innerHTML += `
            <div class="student">
                <h3>${student.studentName}</h3>
                <p>Roll Number: ${student.rollNumber}</p>
                <p>Course: ${student.courseName}</p>
                <p>Department: ${student.department}</p>
                <p>Status: ${student.status}</p>
            </div>
        `;
  });

  // Using map() to get JavaScript students

  let javaScriptStudents = enrollments
    .filter(function (student) {
      return student.courseName === "JavaScript";
    })
    .map(function (student) {
      return student.studentName;
    });

  jsStudents.innerText = javaScriptStudents.join(", ");

  // Using reduce() to count enrolled JavaScript students

  let count = enrollments.reduce(function (total, student) {
    if (student.courseName === "JavaScript" && student.status === "Enrolled") {
      return total + 1;
    }

    return total;
  }, 0);

  totalEnrolled.innerText = count;
}

// Change records when department is selected

departmentSelect.addEventListener("change", displayStudents);

// Display all records when page loads

displayStudents();
