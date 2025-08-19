document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.username === username && u.password === password);

    if(user){
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loggedInUser", username);
      window.location.href = "index.html";
    } else {
      loginError.textContent = "Username atau password salah!";
    }
  });
});
