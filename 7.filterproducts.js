// 7. filter products above 25000
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 20000 },
  { name: "TV", price: 30000 }
];
let expensive = products.filter(p => p.price > 25000);
console.log(expensive);

