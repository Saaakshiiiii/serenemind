document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password })
  });

  const result = await response.json();

  if (result.message === "User created successfully") {
    alert("Registration successful! Please login.");
    window.location.href = "index.html";
  } else {
    alert(result.message);
  }
});
