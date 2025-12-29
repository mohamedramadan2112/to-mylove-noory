function checkPassword() {
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (pass === "3011") {
    window.location.href = "message.html";
  } else {
    error.style.display = "block";
  }
}
