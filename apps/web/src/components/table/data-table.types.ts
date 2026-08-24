import { ColumnDef, Table } from '@tanstack/react-table';
import { type Column } from '@tanstack/react-table';

export type DataTableProps<TData, TValue> = {
  /** Column definitions — fully typed against TData, so any shape of data works. */
  columns: ColumnDef<TData, TValue>[];
  /** Row data. */
  data: TData[];
};

export interface DataTablePaginationProps<TData> {
  table: Table<TData>;
}

export interface DataTableColumnHeaderProps<
  TData,
  TValue,
> extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>;
  title: string;
}
