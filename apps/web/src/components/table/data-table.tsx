'use client';
import { useState } from 'react';

import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  type RowSelectionState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { DataTableToolbar } from './data-table-toolbar';
import { DataTablePagination } from './data-table-pagination';

interface DataTableProps<TData, TValue> {
  /** Column definitions — fully typed against TData, so any shape of data works. */
  columns: ColumnDef<TData, TValue>[];
  /** Row data. */
  data: TData[];
  /**
   * Key of a column to use for the free-text search box in the toolbar.
   * Leave undefined to hide the search box.
   */
  searchColumn?: string;
  /** Placeholder text for the search box. */
  searchPlaceholder?: string;
  /** Show/hide the column-visibility dropdown in the toolbar. */
  enableColumnVisibility?: boolean;
  /** Called when the user clicks a row (optional row-click handler). */
  onRowClick?: (row: TData) => void;
  /** Shown instead of rows while data is loading. */
  isLoading?: boolean;
  /** Message shown when there is no data. */
  emptyMessage?: string;
  /** Number of rows per page (default 10). */
  pageSize?: number;
  isSkeleton?: boolean;
}

/**
 * A fully generic, reusable data table built on TanStack Table.
 *
 * Because it's generic over `<TData, TValue>`, the same component works for
 * any data shape — just pass typed `columns` + `data` and it infers the rest.
 *
 * @example
 * <DataTable columns={userColumns} data={users} searchColumn="name" />
 */

function SkeletonRows({ columnCount, rowCount }: { columnCount: number; rowCount: number }) {
  return (
    <>
      {Array.from({ length: rowCount }).map((_, i) => (
        <tr key={i} className="border-b border-slate-100 last:border-0 dark:border-slate-800/60">
          {Array.from({ length: columnCount }).map((__, j) => (
            <td key={j} className="px-4 py-3">
              <div className="h-4 w-full max-w-[160px] animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
export function DataTable<TData, TValue>({
  columns,
  data,
  searchColumn,
  searchPlaceholder,
  enableColumnVisibility = true,
  onRowClick,
  isLoading = false,
  emptyMessage = 'اطلاعاتی برای نمایش وجود ندارد.',
  pageSize = 6,
  isSkeleton = false,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    initialState: {
      pagination: { pageSize },
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="w-full space-y-4">
      <DataTableToolbar
        table={table}
        searchColumn={searchColumn}
        searchPlaceholder={searchPlaceholder}
        enableColumnVisibility={enableColumnVisibility}
      />

      <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="fi-table w-full text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr
                  key={headerGroup.id}
                  className="border-b border-slate-200 dark:border-slate-800"
                >
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 font-medium whitespace-nowrap text-slate-500 dark:text-slate-400"
                      style={{
                        width: header.getSize() !== 150 ? header.getSize() : undefined,
                      }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {isSkeleton ? (
                <SkeletonRows columnCount={columns.length} rowCount={pageSize} />
              ) : table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    data-state={row.getIsSelected() ? 'selected' : undefined}
                    onClick={() => onRowClick?.(row.original)}
                    className={[
                      'border-b border-slate-100 last:border-0 dark:border-slate-800/60',
                      onRowClick
                        ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/60'
                        : '',
                      'data-[state=selected]:bg-slate-100 dark:data-[state=selected]:bg-slate-800/60',
                    ].join(' ')}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className={`px-4 py-3 text-slate-700 dark:text-slate-200 ${isSkeleton} ? 'skeleton' : ''`}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className={`h-60 px-4 text-slate-500 dark:text-slate-400`}
                  >
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DataTablePagination table={table} />
    </div>
  );
}
