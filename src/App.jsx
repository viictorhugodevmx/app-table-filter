import { useMemo, useState } from 'react';

const USERS = [
  { id: 1, name: 'Ana', role: 'Admin', active: true },
  { id: 2, name: 'Luis', role: 'User', active: false },
  { id: 3, name: 'María', role: 'User', active: true },
  { id: 4, name: 'Carlos', role: 'Manager', active: true },
  { id: 5, name: 'Sofía', role: 'Admin', active: false },
];

const App = () => {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('all');
  const [activeOnly, setActiveOnly] = useState(false);

  const filteredUsers = useMemo(() => {
    return USERS.filter(user => {
      const matchesSearch = user.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesRole =
        role === 'all' ? true : user.role === role;

      const matchesActive =
        activeOnly ? user.active === true : true;

      return matchesSearch && matchesRole && matchesActive;
    });
  }, [search, role, activeOnly]);


  return (
    <div>
      <h1>Tabla de usuarios</h1>

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          style={{ marginLeft: '8px' }}
        >
          <option value="all">Todos los roles</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
          <option value="Manager">Manager</option>
        </select>

        <label style={{ marginLeft: '8px' }}>
          <input
            type="checkbox"
            checked={activeOnly}
            onChange={e => setActiveOnly(e.target.checked)}
          />
          Solo activos
        </label>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Rol</th>
            <th>Activo</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>{user.active ? 'Sí' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
