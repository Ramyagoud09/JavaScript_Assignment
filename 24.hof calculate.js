// 24. HOF calculate
function calculate(operation) {
  if (operation === "add") return (a, b) => a + b;
  if (operation === "multiply") return (a, b) => a * b;
}
let add = calculate("add");
console.log(add(5, 10));
let multiply = calculate("multiply");
console.log(multiply(5, 10));

