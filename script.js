// BAR CHART
const ctx1 = document.getElementById('barChart');

new Chart(ctx1, {
    type: 'bar',
    data: {
        labels: ['2020', '2021', '2022'],
        datasets: [
            {
                label: 'Laki-laki',
                data: [40, 50, 65],
                backgroundColor: 'blue'
            },
            {
                label: 'Perempuan',
                data: [60, 70, 80],
                backgroundColor: 'pink'
            }
        ]
    }
});

// PIE CHART
const ctx2 = document.getElementById('pieChart');

new Chart(ctx2, {
    type: 'pie',
    data: {
        labels: ['Laki-laki', 'Perempuan'],
        datasets: [{
            data: [155, 210],
            backgroundColor: ['blue', 'pink']
        }]
    }
});