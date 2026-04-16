import { useState } from 'react';
import type { DataTableProps, Column } from './types';

function TableCell<T, K extends keyof T>({ item, column }: { item: T; column: Column<T, K> }) {

    const value = item[column.key];

    if (column.render) {
    return <>{column.render(value, item)}</>;
    }

    if (value === null || value === undefined) return <>—</>;
    if (typeof value === 'object') return <>{JSON.stringify(value)}</>;
    return <>{String(value)}</>;
}

export function DataTable<T extends { id: string | number }>({
    data,
    columns,
    onSave,
    onEdit,
    }: DataTableProps<T>) {
        const [editingOriginal, setEditingOriginal] = useState<T | null>(null);
        const [editingRow, setEditingRow] = useState<Partial<T> | null>(null);

        const startEdit = (item: T) => {
            setEditingOriginal(item);
            setEditingRow({ ...item }); 
            onEdit?.(item);
        };

    const handleFieldChange = <K extends keyof T>(key: K, value: T[K]) => {
        setEditingRow((prev) => {
            if (!prev) return null;
            return {
                ...prev,
                [key]: value,
            };
        });
    };

    const handleSave = () => {
        if (editingOriginal && editingRow) {
            onSave?.(editingOriginal, editingRow);
        }
        setEditingOriginal(null);
        setEditingRow(null);
    };

    const handleCancel = () => {
        setEditingOriginal(null);
        setEditingRow(null);
    };

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={String(col.key)}>{col.header}</th>
                        ))}
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            {columns.map((col, index) => (
                                <td key={`${String(col.key)}-${index}`}>
                                    <TableCell item={item} column={col} />
                                </td>
                            ))}
                            <td>
                                <button onClick={() => startEdit(item)}>Editar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {editingRow && editingOriginal && (
                <div className="edit-modal">
                    <h3>Editando ID: {editingOriginal.id}</h3>
                    
                    {columns.map((col) => (
                        <div key={String(col.key)}>
                            <label>{col.header}</label>
                                <input
                                    value={String(editingRow[col.key] ?? '')}
                                    onChange={(e) => {
                                        const raw = e.target.value;
                                        if ('parse' in col) {
                                        const parsed = col.parse(raw);
                                        handleFieldChange(col.key, parsed);
                                        } 
                                    }}
                                />
                        </div>
                    ))}
                    <button onClick={handleSave}>Guardar</button>
                    <button onClick={handleCancel}>Cancelar</button>
                </div>
            )}
        </div>
    );
}