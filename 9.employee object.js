// 9. employee object with method
let employee = {
  name: "Alice",
  salary: 40000,
  department: "HR",
  increaseSalary(percent) {
    this.salary += this.salary * (percent / 100);
  }
};
employee.increaseSalary(10);
console.log(employee.salary);

