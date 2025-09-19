function registerUser() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.username === username)) {
    alert("Username already taken!");
    return false;
  }
  users.push({ name, email, username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful! Please login.");
  window.location.href = "login.html";
  return false;
}