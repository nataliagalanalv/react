interface Column<T> {
    header: string;
    key: keyof T;
    render?: (value: T[keyof T], item: T) => React.ReactNode;
}

interface DataTableProps<T extends { id: string | number }> {
    data: T[];
    columns: Column<T>[];
    onSave?: (original: T, updated: Partial<T>) => void;
    onEdit?: (item: T) => void;
}

export type { Column, DataTableProps };