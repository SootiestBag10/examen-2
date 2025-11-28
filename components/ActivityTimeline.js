function ActivityTimeline() {
  try {
    const activities = [
      { id: 1, user: 'Admin Uno', action: 'creó un nuevo usuario', time: '5 min', icon: 'user-plus', color: 'blue' },
      { id: 2, user: 'Usuario Uno', action: 'cambió su contraseña', time: '15 min', icon: 'key', color: 'green' },
      { id: 3, user: 'Super Uno', action: 'actualizó configuración del sistema', time: '1 hora', icon: 'settings', color: 'purple' },
      { id: 4, user: 'Admin Dos', action: 'generó reporte mensual', time: '2 horas', icon: 'file-text', color: 'orange' },
      { id: 5, user: 'Usuario Dos', action: 'inició sesión', time: '3 horas', icon: 'log-in', color: 'blue' }
    ];

    const colorClasses = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    };

    return (
      <div className="bg-[var(--card-bg)] rounded-xl p-6 border border-[var(--border-color)] hover:shadow-lg transition-all-smooth" data-name="activity-timeline" data-file="components/ActivityTimeline.js">
        <h3 className="text-lg font-semibold mb-4 text-[var(--text-primary)]">Actividad Reciente</h3>
        <div className="space-y-4">
          {activities.map(activity => (
            <div key={activity.id} className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[activity.color]}`}>
                <div className={`icon-${activity.icon} text-lg`}></div>
              </div>
              <div className="flex-1">
                <p className="text-[var(--text-primary)] font-medium">{activity.user}</p>
                <p className="text-sm text-[var(--text-secondary)]">{activity.action}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">Hace {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('ActivityTimeline error:', error);
    return null;
  }
}