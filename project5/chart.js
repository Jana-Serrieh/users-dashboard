let usersChart = null;
export function renderChart(chartCanvas, users) {
    const names = users.map(user => user.name);
    const postCounts = users.map(user => user.postCount);

    if (usersChart !== null) {
        usersChart.destroy();
    }

    usersChart = new Chart(chartCanvas, {
        type: "bar",
        data: {
            labels: names,
            datasets: [
                {
                    label: "Number of Posts",
                    data: postCounts,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}