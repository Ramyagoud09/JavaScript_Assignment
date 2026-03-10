// 8. reduce() total price
let products =[
  {name:"Laptop",price:50000},
  {name:"mobile",price:35000},
  {name:"spaker",price:20000}
]
let totalPrice = products.reduce((acc, p) => acc + p.price, 0);
console.log(totalPrice);
