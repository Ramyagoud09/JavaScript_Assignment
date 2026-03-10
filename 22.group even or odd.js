// 22. group even/odd
let arr22 = [1, 2, 3, 4, 5];
let grouped = arr22.reduce((acc, num) => {
  (num % 2 === 0 ? acc.even : acc.odd).push(num);
  return acc;
}, { even: [], odd: [] });
console.log(grouped);

