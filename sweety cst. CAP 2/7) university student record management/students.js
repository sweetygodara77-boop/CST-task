// ---------- Task 1: Array of objects (5 students) ----------
const students = [
  { id: 1, name: "Aarav Sharma", marks: 78, attendance: 92 },
  { id: 2, name: "Priya Verma",  marks: 55, attendance: 85 },
  { id: 3, name: "Rohan Singh",  marks: 88, attendance: 95 },
  { id: 4, name: "Neha Gupta",   marks: 42, attendance: 70 },
  { id: 5, name: "Karan Yadav",  marks: 66, attendance: 80 }
];

console.log("All Student Records:", students);

// ---------- Task 2: find() - student with ID 3 ----------
const student3 = students.find(function (student) {
  return student.id === 3;
});
console.log("Student with ID 3:", student3);

// ---------- Task 3: map() - array of names only ----------
const studentNames = students.map(function (student) {
  return student.name;
});
console.log("Student Names:", studentNames);

// ---------- Task 4: filter() - students with 60 or more marks ----------
const passedStudents = students.filter(function (student) {
  return student.marks >= 60;
});
console.log("Students with 60 or more marks:", passedStudents);

// ---------- Task 5: forEach() - name and marks of each student ----------
console.log("Name and Marks of each student:");
students.forEach(function (student) {
  console.log(student.name + " - " + student.marks);
});

// ---------- Task 6: reduce() - total marks ----------
const totalMarks = students.reduce(function (sum, student) {
  return sum + student.marks;
}, 0);
console.log("Total Marks of all students:", totalMarks);

// ---------- Task 7: reduce() - average marks ----------
const averageMarks = students.reduce(function (sum, student) {
  return sum + student.marks;
}, 0) / students.length;
console.log("Average Marks of all students:", averageMarks.toFixed(2));
