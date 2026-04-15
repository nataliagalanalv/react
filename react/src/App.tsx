import { DataTable } from './components/DataTable';
import { Column } from './components/types';

interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: "Natalia", email: "natalia@dev.com" },
  { id: 2, name: "Gemini", email: "gemini@ai.com" }
];

const columns: Column<User>[] = [
  { header: "Nombre Completo", key: "name" },
  { header: "Correo Electrónico", key: "email" }
];

function App() {
  return (
    <div className="App">
      <h1>Mis Usuarios</h1>
      <DataTable data={users} columns={columns} />
    </div>
  );
}
