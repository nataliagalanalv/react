import { useState } from 'react';
import type { DataTableProps } from './types';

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

    const handleFieldChange = (key: keyof T, value: string) => {
        setEditingRow((prev) => prev ? { ...prev, [key]: value } : null);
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

    const renderCellValue = (value: T[keyof T]): string => {
        if (value === null || value === undefined) return '—';
        if (typeof value === 'object') return JSON.stringify(value);
        return String(value);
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
                            {columns.map((col) => (
                                <td key={String(col.key)}>
                                    {col.render
                                        ? col.render(item[col.key], item)
                                        : renderCellValue(item[col.key])
                                    }
                                </td>
                            ))}
                            <td>
                                <button onClick={() => startEdit(item)}>
                                    Editar
                                </button>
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
                                onChange={(e) =>
                                    handleFieldChange(col.key, e.target.value)
                                }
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