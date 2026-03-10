// 27. frequency count
let arr27 = ["a", "b", "a", "c", "b", "a"];
let freq = arr27.reduce((acc, val) => {
  acc[val] = (acc[val] || 0) + 1;
  return acc;
}, {});
console.log(freq);

