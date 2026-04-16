import React from 'react';

interface BaseColumn<T, K extends keyof T> {
    header: string;
    key: K;
    render?: (value: T[K], item: T) => React.ReactNode;
}

interface EditableColumn<T, K extends keyof T> extends BaseColumn<T, K> {
    parse: (value: string) => T[K];
}

type Column<T, K extends keyof T = keyof T> =
    | BaseColumn<T, K>
    | EditableColumn<T, K>;

type Columns<T> = {
    [K in keyof T]: Column<T, K>;
}[keyof T];

interface DataTableProps<T extends { id: string | number }> {
    data: T[];
    columns: Columns<T>[];
    onSave?: (original: T, updated: Partial<T>) => void;
    onEdit?: (item: T) => void;
}

export type { Columns, Column, DataTableProps };