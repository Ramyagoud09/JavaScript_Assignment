// 10. largest number using reduce
let arr10 = [5, 12, 8, 25, 3];
let largest = arr10.reduce((max, val) => val > max ? val : max);
console.log(largest);

