// 21. average marks & highest scorer
let students21 = [
  { name: "A", marks: 70 },
  { name: "B", marks: 90 },
  { name: "C", marks: 80 }
];
let avg = students21.reduce((acc, s) => acc + s.marks, 0) / students21.length;
let highest = students21.reduce((max, s) => s.marks > max.marks ? s : max);
console.log("Average:", avg, "Highest:", highest.name);

