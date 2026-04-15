import { useState } from 'react';
import { Column, DataTableProps } from './types';

// La "T" aquí representa cualquier tipo de objeto (Task, User, etc.)
export function DataTable<T extends { id: string | number }>({ 
  data, 
  columns 
}: DataTableProps<T>) {
  
  // 🎯 El truco del Partial<T>: 
  // Nos permite tener un objeto que tiene "algunas" propiedades de T mientras el usuario edita
  const [editingRow, setEditingRow] = useState<Partial<T> | null>(null);

  const startEdit = (item: T) => {
    setEditingRow(item); // Al empezar, cargamos los datos actuales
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
                  {/* Renderizamos el valor de la propiedad de forma segura */}
                  {String(item[col.key])}
                </td>
              ))}
              <td>
                <button onClick={() => startEdit(item)}>Editar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

        {/* Mini formulario de edición para demostrar el Partial<T> */}
        {editingRow && (
          <div className="edit-modal">
            <h3>Editando ID: {editingRow.id}</h3>
            <p>Campos cargados en el estado temporal: {Object.keys(editingRow).length}</p>
            <button onClick={() => setEditingRow(null)}>Cerrar</button>
          </div>
        )}
      </div>
    );
  }
