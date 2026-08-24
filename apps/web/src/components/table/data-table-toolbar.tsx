/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import * as React from 'react';
import { type Column, type Table } from '@tanstack/react-table';

// Lets any column opt into a display label via `meta: { label: "..." }`,
// used for cases where `header` is a component (e.g. DataTableColumnHeader)
// rather than a plain string.
declare module '@tanstack/react-table' {
  interface ColumnMeta<TData, TValue> {
    label?: string;
  }
}

/** Resolves a human-readable title for a column, in priority order:
 *  1. `meta.label` set on the column definition
 *  2. `header` if it's a plain string
 *  3. the column id, humanized (e.g. "createdAt" -> "Created At")
 */
function getColumnLabel<TData, TValue>(column: Column<TData, TValue>): string {
  const meta = column.columnDef.meta?.label;
  if (meta) return meta;

  const header = column.columnDef.header;
  if (typeof header === 'string') return header;

  return column.id
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]/g, ' ')
    .replace(/^./, (c) => c.toUpperCase());
}

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchColumn?: string;
  searchPlaceholder?: string;
  enableColumnVisibility?: boolean;
}

export function DataTableToolbar<TData>({
  table,
  searchColumn,
  searchPlaceholder = 'جستجو...',
  enableColumnVisibility = true,
}: DataTableToolbarProps<TData>) {
  const [visibilityOpen, setVisibilityOpen] = React.useState(false);
  const column = searchColumn ? table.getColumn(searchColumn) : undefined;

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex flex-1 items-center gap-2">
        {column && (
          <input
            value={(column.getFilterValue() as string) ?? ''}
            onChange={(e) => column.setFilterValue(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-9 w-full max-w-xs rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        )}
      </div>

      {enableColumnVisibility && (
        <div className="relative">
          <button
            type="button"
            onClick={() => setVisibilityOpen((v) => !v)}
            className="h-9 rounded-md border border-slate-200 px-3 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            ستون ها
          </button>
          {visibilityOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setVisibilityOpen(false)} />
              <div className="absolute right-0 z-20 mt-1 w-44 rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-800 dark:bg-slate-950">
                {table
                  .getAllColumns()
                  .filter((col) => col.getCanHide())
                  .map((col) => (
                    <label
                      key={col.id}
                      className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <input
                        type="checkbox"
                        checked={col.getIsVisible()}
                        onChange={(e) => col.toggleVisibility(e.target.checked)}
                        className="h-3.5 w-3.5"
                      />
                      {getColumnLabel(col)}
                    </label>
                  ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
