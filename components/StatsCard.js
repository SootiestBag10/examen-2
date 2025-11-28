function StatsCard({ title, value, icon, color }) {
  try {
    const colorClasses = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      purple: 'from-purple-500 to-purple-600',
      orange: 'from-orange-500 to-orange-600'
    };

    return (
      <div className="bg-[var(--card-bg)] rounded-xl p-6 border border-[var(--border-color)] hover:shadow-lg transition-all-smooth" data-name="stats-card" data-file="components/StatsCard.js">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[var(--text-secondary)] text-sm mb-1">{title}</p>
            <p className="text-3xl font-bold text-[var(--text-primary)]">{value}</p>
          </div>
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}>
            <div className={`icon-${icon} text-2xl text-white`}></div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('StatsCard error:', error);
    return null;
  }
}