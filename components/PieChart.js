function PieChart() {
  try {
    const chartRef = React.useRef(null);

    React.useEffect(() => {
      const ctx = chartRef.current.getContext('2d');
      const chart = new ChartJS(ctx, {
        type: 'pie',
        data: {
          labels: ['Usuarios', 'SuperUsuarios', 'Administradores'],
          datasets: [{
            data: [156, 12, 8],
            backgroundColor: ['#3b82f6', '#a855f7', '#f97316'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                padding: 20,
                font: { size: 12 }
              }
            }
          }
        }
      });

      return () => chart.destroy();
    }, []);

    return (
      <div className="bg-[var(--card-bg)] rounded-xl p-6 border border-[var(--border-color)] hover:shadow-lg transition-all-smooth" data-name="pie-chart" data-file="components/PieChart.js">
        <h3 className="text-lg font-semibold mb-4 text-[var(--text-primary)]">Distribución de Usuarios</h3>
        <div className="h-64">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PieChart error:', error);
    return null;
  }
}