function Sidebar({ isOpen, currentUser, activePage = 'dashboard' }) {
  try {
    const [activeMenu, setActiveMenu] = React.useState(activePage);
    const [expandedMenus, setExpandedMenus] = React.useState([activePage]);

    const toggleMenu = (menu) => {
      if (expandedMenus.includes(menu)) {
        setExpandedMenus(expandedMenus.filter(m => m !== menu));
      } else {
        setExpandedMenus([...expandedMenus, menu]);
      }
    };

    const navigateTo = (page) => {
      const pages = {
        'dashboard': 'dashboard.html',
        'users': 'users.html',
        'reports': 'reports.html'
      };
      if (pages[page]) {
        window.location.href = pages[page];
      }
    };

    const menuItems = [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', submenu: [], page: 'dashboard' },
      { id: 'users', label: 'Usuarios', icon: 'users', submenu: ['Lista de Usuarios', 'Agregar Usuario', 'Roles'], page: 'users' },
      { id: 'reports', label: 'Reportes', icon: 'file-text', submenu: ['Actividad', 'Estadísticas', 'Exportar'], page: 'reports' },
      { id: 'settings', label: 'Configuración', icon: 'settings', submenu: ['General', 'Seguridad', 'Notificaciones'], page: null }
    ];

    if (!isOpen) return null;

    return (
      <div className="fixed left-0 top-16 h-full w-64 bg-[var(--card-bg)] border-r border-[var(--border-color)] p-4 overflow-y-auto transition-all-smooth z-40" data-name="sidebar" data-file="components/Sidebar.js">
        <div className="mb-6 p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg text-white">
          <p className="text-sm opacity-90">Rol actual</p>
          <p className="font-bold text-lg">{currentUser.role}</p>
        </div>

        <nav>
          {menuItems.map(item => (
            <div key={item.id} className="mb-2">
              <button
                onClick={() => { 
                  setActiveMenu(item.id); 
                  if (item.page) {
                    navigateTo(item.page);
                  } else if (item.submenu.length > 0) {
                    toggleMenu(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all-smooth ${activeMenu === item.id ? 'bg-[var(--primary-color)] text-white' : 'text-[var(--text-primary)] hover:bg-[var(--secondary-color)]'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`icon-${item.icon} text-lg`}></div>
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.submenu.length > 0 && (
                  <div className={`icon-chevron-${expandedMenus.includes(item.id) ? 'down' : 'right'} text-sm`}></div>
                )}
              </button>
              
              {item.submenu.length > 0 && expandedMenus.includes(item.id) && (
                <div className="ml-4 mt-2 space-y-1">
                  {item.submenu.map((sub, idx) => (
                    <button key={idx} className="w-full text-left p-2 pl-8 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[var(--secondary-color)] transition-all-smooth">
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    );
  } catch (error) {
    console.error('Sidebar error:', error);
    return null;
  }
}