document.getElementById("moodForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const mood = document.getElementById("mood").value;
  const note = document.getElementById("note").value;

  const response = await fetch("/api/moods", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mood, note })
  });

  const result = await response.json();
  alert(result.message);
  document.getElementById("note").value = "";
});

async function logout() {
  await fetch("/api/auth/logout");
  window.location.href = "index.html";
}
