let A = parseFloat(prompt("Nhập số A:"));
let operator = prompt("Nhập phép tính (+, -, *, /):");
let B = parseFloat(prompt("Nhập số B:"));
let result;

switch (operator) {
  case "+":
    result = A + B;
    break;
  case "-":
    result = A - B;
    break;
  case "*":
    result = A * B;
    break;
  case "/":
    if (B !== 0) {
      result = A / B;
    } else {
      result = "Không thể chia cho 0";
    }
    break;
  default:
    result = "Phép tính không hợp lệ";
}

alert(`Kết quả của ${A} ${operator} ${B} là: ${result}`);
