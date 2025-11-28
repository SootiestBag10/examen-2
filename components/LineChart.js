function LineChart() {
  try {
    const chartRef = React.useRef(null);

    React.useEffect(() => {
      const ctx = chartRef.current.getContext('2d');
      const chart = new ChartJS(ctx, {
        type: 'line',
        data: {
          labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
          datasets: [{
            label: 'Actividad Semanal',
            data: [65, 59, 80, 81, 56, 55, 40],
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true }
          }
        }
      });

      return () => chart.destroy();
    }, []);

    return (
      <div className="bg-[var(--card-bg)] rounded-xl p-6 border border-[var(--border-color)] hover:shadow-lg transition-all-smooth" data-name="line-chart" data-file="components/LineChart.js">
        <h3 className="text-lg font-semibold mb-4 text-[var(--text-primary)]">Actividad Semanal</h3>
        <div className="h-64">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LineChart error:', error);
    return null;
  }
}
