// 28. filter users above 18 and marks > 70
let users28 = [
  { name: "raju", age: 20, marks: 80 },
  { name: "varun", age: 17, marks: 75 }
];
let filteredUsers = users28.filter(u => u.age > 18).filter(u => u.marks > 70);
console.log(filteredUsers);

