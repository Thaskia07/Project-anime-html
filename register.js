document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const newUsername = document.getElementById("newUsername").value.trim();
  const newPassword = document.getElementById("newPassword").value.trim();

  if (!newUsername || !newPassword) {
    document.getElementById("registerError").innerText = "Username dan Password wajib diisi!";
    return;
  }

  // Ambil daftar user yang sudah ada
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Cek apakah username sudah ada
  if (users.some(u => u.username === newUsername)) {
    document.getElementById("registerError").innerText = "Username sudah digunakan!";
    return;
  }

  // Tambahkan user baru
  users.push({ username: newUsername, password: newPassword });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registrasi berhasil! Silakan login.");
  window.location.href = "login.html";
});
