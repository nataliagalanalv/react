import { DataTable } from './components/DataTable';
import type { Columns } from './components/types';
import { getDaysDifference } from './utils/dateUtils';

interface User {
    id: number;
    name: string;
    email: string;
    active: boolean;
    createdAt: string; 
}

const users: User[] = [
    { id: 1, name: 'Natalia', email: 'natalia@dev.com', active: true , createdAt: '2024-01-01'},
    { id: 2, name: 'Gemini', email: 'gemini@ai.com',   active: false, createdAt: '2024-01-02' },
];

const columns = [
    { header: 'Nombre', key: 'name', parse: (v: string) => v },
    { header: 'Correo', key: 'email', parse: (v: string) => v },

    {
        header: 'Estado',
        key: 'active',
        render: (value: boolean) => (
            <span style={{ color: value ? 'green' : 'gray' }}>
                {value ? 'Activo' : 'Inactivo'}
            </span>
        ),
        parse: (v: string) => v === 'true',
    },

    {
        header: 'Días desde creación',
        key: 'createdAt',
        render: (value: string) => {
            if (!value) return '—';
            const days = getDaysDifference(value, new Date());
            return <span>Hace {days} días</span>;
        },
        parse: (v: string) => v,
    }
] satisfies Columns<User>[];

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