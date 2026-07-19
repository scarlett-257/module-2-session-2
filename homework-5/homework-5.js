let numberA = 5;
let stringB = "5";

if (numberA == stringB) {
  console.log("numberA == stringB");
} else {
  console.log("numberA != stringB");
}

if (numberA === stringB) {
  console.log("numberA === stringB");
} else {
  console.log("numberA !== stringB");
}

let understood = confirm("Bạn đã hiểu bài chưa?");
console.log(understood);
