async function loadHistory() {
  const response = await fetch("/api/moods/history");
  const moods = await response.json();

  const tableBody = document.getElementById("historyTable");
  tableBody.innerHTML = "";

  moods.forEach((entry) => {
    const row = `
      <tr>
        <td>${new Date(entry.date).toLocaleDateString()}</td>
        <td>${entry.mood}</td>
        <td>${entry.note}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

loadHistory();
function downloadPDF() {
  const content = document.body.innerText;
  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Mood_Report.txt";
  link.click();
}
