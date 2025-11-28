function Topbar({ currentUser, darkMode, toggleDarkMode, toggleSidebar }) {
  try {
    const [showNotifications, setShowNotifications] = React.useState(false);
    const [showUserMenu, setShowUserMenu] = React.useState(false);

    const notifications = [
      { id: 1, text: 'Nuevo usuario registrado', time: '5 min' },
      { id: 2, text: 'Actualización del sistema disponible', time: '1 hora' },
      { id: 3, text: 'Informe mensual generado', time: '2 horas' }
    ];

    const getInitials = (name) => {
      return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    return (
      <div className="bg-[var(--card-bg)] border-b border-[var(--border-color)] px-6 py-4 sticky top-0 z-50" data-name="topbar" data-file="components/Topbar.js">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-[var(--secondary-color)] rounded-lg transition-all-smooth">
              <div className="icon-menu text-xl text-[var(--text-primary)]"></div>
            </button>
            <h1 className="text-xl font-bold text-[var(--text-primary)]">Sistema de Administración</h1>
            <span className="text-xs text-[var(--text-secondary)] hidden md:inline">v1.1.0 – Actualizado: 27/11/2025</span>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={toggleDarkMode} className="p-2 hover:bg-[var(--secondary-color)] rounded-lg transition-all-smooth">
              <div className={`icon-${darkMode ? 'sun' : 'moon'} text-xl text-[var(--text-primary)]`}></div>
            </button>

            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 hover:bg-[var(--secondary-color)] rounded-lg relative transition-all-smooth">
                <div className="icon-bell text-xl text-[var(--text-primary)]"></div>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-[var(--card-bg)] rounded-lg shadow-lg border border-[var(--border-color)] p-4">
                  <h3 className="font-semibold mb-3 text-[var(--text-primary)]">Notificaciones</h3>
                  {notifications.map(notif => (
                    <div key={notif.id} className="p-3 hover:bg-[var(--secondary-color)] rounded-lg mb-2 transition-all-smooth">
                      <p className="text-sm text-[var(--text-primary)]">{notif.text}</p>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">{notif.time}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-2 hover:bg-[var(--secondary-color)] rounded-lg p-2 transition-all-smooth">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                  {getInitials(currentUser.name)}
                </div>
                <span className="hidden md:inline text-[var(--text-primary)] font-medium">{currentUser.name}</span>
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-[var(--card-bg)] rounded-lg shadow-lg border border-[var(--border-color)] p-2">
                  <button className="w-full text-left px-4 py-2 hover:bg-[var(--secondary-color)] rounded-lg transition-all-smooth text-[var(--text-primary)]">Ver perfil</button>
                  <button className="w-full text-left px-4 py-2 hover:bg-[var(--secondary-color)] rounded-lg transition-all-smooth text-[var(--text-primary)]">Configuración</button>
                  <button onClick={() => { localStorage.removeItem('loggedInUser'); window.location.href = 'index.html'; }} className="w-full text-left px-4 py-2 hover:bg-red-100 rounded-lg transition-all-smooth text-red-600">Cerrar sesión</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Topbar error:', error);
    return null;
  }
}