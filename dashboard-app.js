class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-color)]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Algo salió mal</h1>
            <button onClick={() => window.location.reload()} className="px-6 py-2 bg-[var(--primary-color)] text-white rounded-lg">
              Recargar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function DashboardApp() {
  try {
    const [darkMode, setDarkMode] = React.useState(false);
    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const [currentUser, setCurrentUser] = React.useState(null);

    React.useEffect(() => {
      const user = localStorage.getItem('loggedInUser');
      if (!user) {
        window.location.href = 'index.html';
        return;
      }
      setCurrentUser(JSON.parse(user));

      const theme = localStorage.getItem('theme');
      if (theme === 'dark') {
        setDarkMode(true);
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    }, []);

    const toggleDarkMode = () => {
      const newMode = !darkMode;
      setDarkMode(newMode);
      if (newMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      }
    };

    if (!currentUser) return null;

    return (
      <div className="min-h-screen bg-[var(--bg-color)]" data-name="dashboard-app" data-file="dashboard-app.js">
        <Topbar currentUser={currentUser} darkMode={darkMode} toggleDarkMode={toggleDarkMode} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} currentUser={currentUser} activePage="dashboard" />
          <main className={`flex-1 p-6 ${sidebarOpen ? 'ml-64' : 'ml-0'} transition-all-smooth`}>
            <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard title="Usuarios Totales" value="156" icon="users" color="blue" />
                <StatsCard title="Activos Hoy" value="42" icon="user-check" color="green" />
                <StatsCard title="SuperUsuarios" value="12" icon="shield" color="purple" />
                <StatsCard title="Administradores" value="8" icon="crown" color="orange" />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LineChart />
                <PieChart />
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DashboardApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <DashboardApp />
  </ErrorBoundary>
);