async function loadChart() {
  const response = await fetch("/api/moods/stats");
  const stats = await response.json();

  const labels = stats.map(item => item._id);
  const values = stats.map(item => item.count);

  const ctx = document.getElementById("moodChart").getContext("2d");

  new Chart(ctx, {
  type: "bar",
  data: {
    labels: labels,
    datasets: [{
      label: "Mood Count",
      data: values,
      backgroundColor: ["skyblue", "pink", "lightgreen", "orange", "yellow", "violet"],
      borderColor: "black",
      borderWidth: 1
    }]
  },

    options: {
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

loadChart();
