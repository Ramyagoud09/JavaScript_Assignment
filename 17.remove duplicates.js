// 17. remove duplicates
let arr17 = [1, 2, 2, 3, 4, 4];
let unique = arr17.filter((val, idx, self) => self.indexOf(val) === idx);
console.log(unique);

