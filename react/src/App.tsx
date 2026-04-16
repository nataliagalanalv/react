import { DataTable } from './components/DataTable';
import type { Column } from './components/types';

interface User {
    id: number;
    name: string;
    email: string;
    active: boolean;
}

const users: User[] = [
    { id: 1, name: 'Natalia', email: 'natalia@dev.com', active: true  },
    { id: 2, name: 'Gemini', email: 'gemini@ai.com',   active: false },
];

const columns: Column<User>[] = [
    { header: 'Nombre',  key: 'name'  },
    { header: 'Correo',  key: 'email' },
    {
        header: 'Estado',
        key: 'active',
        render: (value) => (
            <span style={{ color: value ? 'green' : 'gray' }}>
                {value ? 'Activo' : 'Inactivo'}
            </span>
        ),
    },
];

function App() {
    const handleSave = (original: User, updated: Partial<User>) => {
        console.log('Original:', original);
        console.log('Cambios:', updated);
    };

    return (
        <div className="App">
            <h1>Mis Usuarios</h1>
            <DataTable
                data={users}
                columns={columns}
                onSave={handleSave}
            />
        </div>
    );
}

export default App;