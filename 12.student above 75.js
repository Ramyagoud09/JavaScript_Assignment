// 12. student names above 75
let students = [
  { name: "Tom", marks: 80 },
  { name: "Jerry", marks: 60 }
];
let topStudents = students.filter(s => s.marks > 75).map(s => s.name);
console.log(topStudents);

