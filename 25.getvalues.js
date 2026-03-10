// 25. getValues
let students21 =[
  {name:"ramya",marks:88},
  {name:"johnny",marks:76},
  {name:"sanjay",marks:92},
]
function getValues(array, key) {
  return array.map(obj => obj[key]);
}
console.log(getValues(students21, "marks"));


