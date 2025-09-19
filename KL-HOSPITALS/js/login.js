function validateLogin() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let validUser = users.find(u => u.username === username && u.password === password);

  if (validUser) {
    localStorage.setItem("currentUser", JSON.stringify(validUser));
    window.location.href = "index.html";
    return false;
  } else {
    document.getElementById("error").innerText = "Invalid username or password!";
    return false;
  }
}