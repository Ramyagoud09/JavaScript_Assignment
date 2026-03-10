// 29. sort by price
let products29 = [
  { name: "A", price: 300 },
  { name: "B", price: 100 },
  { name: "C", price: 200 }
];
products29.sort((a, b) => a.price - b.price);
console.log(products29);
