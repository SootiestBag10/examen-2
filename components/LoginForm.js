function LoginForm({ onLogin }) {
  try {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const users = [
      { email: 'user1@sistema.com', password: 'user123', role: 'Usuario', name: 'Usuario Uno' },
      { email: 'user2@sistema.com', password: 'user123', role: 'Usuario', name: 'Usuario Dos' },
      { email: 'super1@sistema.com', password: 'super123', role: 'SuperUsuario', name: 'Super Uno' },
      { email: 'super2@sistema.com', password: 'super123', role: 'SuperUsuario', name: 'Super Dos' },
      { email: 'admin1@sistema.com', password: 'admin123', role: 'Administrador', name: 'Admin Uno' },
      { email: 'admin2@sistema.com', password: 'admin123', role: 'Administrador', name: 'Admin Dos' }
    ];

    const handleSubmit = (e) => {
      e.preventDefault();
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        onLogin();
      } else {
        setError('Credenciales incorrectas');
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" data-name="login-form" data-file="components/LoginForm.js" style={{background: 'radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)'}}>
        <div className="stars"></div>
        <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <div className="icon-shield-check text-4xl text-white"></div>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Bienvenido</h2>
          <p className="text-center text-gray-600 mb-8">Ingresa tus credenciales para continuar</p>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Correo Electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="tu@correo.com"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                required
              />
            </div>
            {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all-smooth"
            >
              Iniciar Sesión
            </button>
          </form>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center mb-2">Usuarios de prueba:</p>
            <div className="text-xs text-gray-600 space-y-1">
              <p><strong>Usuario:</strong> user1@sistema.com / user123</p>
              <p><strong>SuperUsuario:</strong> super1@sistema.com / super123</p>
              <p><strong>Admin:</strong> admin1@sistema.com / admin123</p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginForm component error:', error);
    return null;
  }
}