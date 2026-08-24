'use client';

import { DataTableColumnHeaderProps } from './data-table.types';

/**
 * Drop-in header renderer that adds click-to-sort behavior + a direction
 * indicator. Use it inside any column's `header` field:
 *
 * @example
 * header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />
 */

function SortIcon({ direction }: { direction: false | 'asc' | 'desc' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-3.5 w-3.5 shrink-0 transition-opacity ${direction ? 'opacity-100' : 'opacity-30'}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direction === 'asc' ? (
        <path d="M12 19V5M5 12l7-7 7 7" />
      ) : direction === 'desc' ? (
        <path d="M12 5v14M19 12l-7 7-7-7" />
      ) : (
        <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
      )}
    </svg>
  );
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className = '',
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={className}>{title}</div>;
  }

  const direction = column.getIsSorted();

  return (
    <button
      type="button"
      onClick={() => column.toggleSorting(direction === 'asc')}
      className={[
        'inline-flex items-center gap-1.5 text-left font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100',
        className,
      ].join(' ')}
    >
      {title}
      <SortIcon direction={direction} />
    </button>
  );
}
