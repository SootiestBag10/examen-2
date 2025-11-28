function UsersTable() {
  try {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [roleFilter, setRoleFilter] = React.useState('all');

    const users = [
      { id: 1, name: 'Usuario Uno', email: 'user1@sistema.com', role: 'Usuario', lastLogin: '27/11/2025 10:30', status: 'active' },
      { id: 2, name: 'Usuario Dos', email: 'user2@sistema.com', role: 'Usuario', lastLogin: '26/11/2025 15:20', status: 'active' },
      { id: 3, name: 'Super Uno', email: 'super1@sistema.com', role: 'SuperUsuario', lastLogin: '27/11/2025 09:15', status: 'active' },
      { id: 4, name: 'Super Dos', email: 'super2@sistema.com', role: 'SuperUsuario', lastLogin: '25/11/2025 18:45', status: 'inactive' },
      { id: 5, name: 'Admin Uno', email: 'admin1@sistema.com', role: 'Administrador', lastLogin: '27/11/2025 08:00', status: 'active' },
      { id: 6, name: 'Admin Dos', email: 'admin2@sistema.com', role: 'Administrador', lastLogin: '27/11/2025 14:30', status: 'active' }
    ];

    const filteredUsers = users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });

    const roleColors = {
      'Usuario': 'bg-blue-100 text-blue-700',
      'SuperUsuario': 'bg-purple-100 text-purple-700',
      'Administrador': 'bg-orange-100 text-orange-700'
    };

    return (
      <div className="bg-[var(--card-bg)] rounded-xl p-6 border border-[var(--border-color)] hover:shadow-lg transition-all-smooth" data-name="users-table" data-file="components/UsersTable.js">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">Usuarios Registrados</h3>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Buscar usuario..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-[var(--border-color)] rounded-lg bg-[var(--bg-color)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-2 border border-[var(--border-color)] rounded-lg bg-[var(--bg-color)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos los roles</option>
              <option value="Usuario">Usuario</option>
              <option value="SuperUsuario">SuperUsuario</option>
              <option value="Administrador">Administrador</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border-color)]">
                <th className="text-left py-3 px-4 text-[var(--text-secondary)] font-medium">Nombre</th>
                <th className="text-left py-3 px-4 text-[var(--text-secondary)] font-medium">Email</th>
                <th className="text-left py-3 px-4 text-[var(--text-secondary)] font-medium">Rol</th>
                <th className="text-left py-3 px-4 text-[var(--text-secondary)] font-medium">Último Acceso</th>
                <th className="text-left py-3 px-4 text-[var(--text-secondary)] font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} className="border-b border-[var(--border-color)] hover:bg-[var(--secondary-color)] transition-all-smooth">
                  <td className="py-3 px-4 text-[var(--text-primary)] font-medium">{user.name}</td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${roleColors[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{user.lastLogin}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      {user.status === 'active' ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UsersTable error:', error);
    return null;
  }
}