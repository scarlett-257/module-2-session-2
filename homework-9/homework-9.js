const ADMIN_USER = "gialinh";
const ADMIN_PASS = "2507";

let username = prompt("Tên đăng nhập");
console.log(username);

let password = prompt("Mật khẩu");
console.log(password);

if (username == ADMIN_USER && password == ADMIN_PASS) {
  let loginSuccess = alert("Đăng nhập thành công");
  console.log(loginSuccess);
} else {
  let loginFailure = alert("Thông tin đăng nhập không chính xác");
  console.log(loginFailure);
}
