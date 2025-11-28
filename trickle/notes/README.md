# Sistema de Administración

Sistema completo de gestión y administración con control de roles y usuarios.

## Características

- **Login seguro** con validación de credenciales
- **Sistema de roles**: Usuario, SuperUsuario, Administrador
- **Dashboard interactivo** con estadísticas en tiempo real
- **Modo oscuro/claro** con persistencia en localStorage
- **Notificaciones** del sistema en tiempo real
- **Tabla de usuarios** con búsqueda y filtros
- **Línea de tiempo** de actividades recientes
- **Gráficos** de actividad semanal y distribución de usuarios
- **Responsive** adaptado a móviles y tablets

## Usuarios de Prueba

### Usuario
- Email: user1@sistema.com / Contraseña: user123
- Email: user2@sistema.com / Contraseña: user123

### SuperUsuario
- Email: super1@sistema.com / Contraseña: super123
- Email: super2@sistema.com / Contraseña: super123

### Administrador
- Email: admin1@sistema.com / Contraseña: admin123
- Email: admin2@sistema.com / Contraseña: admin123

## Estructura del Proyecto

- `index.html` - Página de login con fondo espacial
- `dashboard.html` - Panel principal con estadísticas
- `users.html` - Página de gestión de usuarios
- `reports.html` - Página de reportes y actividad
- `app.js` - Lógica principal de autenticación
- `dashboard-app.js` - Lógica del dashboard
- `users-app.js` - Lógica de la página de usuarios
- `reports-app.js` - Lógica de la página de reportes
- `components/` - Componentes reutilizables
  - LoginForm.js (con fondo espacial animado)
  - Topbar.js
  - Sidebar.js (con navegación entre páginas)
  - StatsCard.js
  - LineChart.js
  - PieChart.js
  - UsersTable.js (en página de usuarios)
  - ActivityTimeline.js (en página de reportes)

## Tecnologías

- React 18
- TailwindCSS
- Chart.js
- Lucide Icons
- LocalStorage para persistencia

## Versión

v1.1.0 - Actualizado: 27/11/2025