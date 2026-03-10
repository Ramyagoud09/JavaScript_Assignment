// 30. mini student management system
let studentSystem = [
  { name: "John", marks: 85 },
  { name: "Alice", marks: 72 },
  { name: "Bob", marks: 60 }
];
// Add student
studentSystem.push({ name: "Eve", marks: 90 });
// Filter top scorers
let topScorers = studentSystem.filter(s => s.marks > 75);
// Calculate average
let avgMarks = studentSystem.reduce((acc, s) => acc + s.marks, 0) / studentSystem.length;
console.log("Top Scorers:", topScorers, "Average Marks:", avgMarks);