export interface Column<T> {
  header: string;
  key: keyof T; // Esto garantiza que la columna pida una propiedad que REALMENTE existe en T
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onEdit?: (item: T) => void;
}