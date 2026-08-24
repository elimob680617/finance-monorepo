'use client';

import { DataTablePaginationProps } from './data-table.types';

function PageButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
    >
      {children}
    </button>
  );
}

export function DataTablePagination<TData>({ table }: DataTablePaginationProps<TData>) {
  const { pageIndex, pageSize } = table.getState().pagination;
  const rowCount = table.getFilteredRowModel().rows.length;
  const selected = table.getFilteredSelectedRowModel().rows.length;

  return (
    <div className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {selected > 0
          ? `${selected} از ${rowCount} ردیف انتخاب شده.`
          : `${rowCount} ردیف در مجموع.`}
      </p>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          ردیف هر صفحه
          <select
            value={pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="h-8 rounded-md border border-slate-200 bg-white px-2 text-slate-700 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
          >
            {[6, 12, 18, 24, 30].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          صفحه {pageIndex + 1} از {Math.max(table.getPageCount(), 1)}
        </p>

        <div className="flex items-center gap-1">
          <PageButton
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            label="First"
          >
            «
          </PageButton>
          <PageButton
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            label="Previous"
          >
            ‹
          </PageButton>
          <PageButton
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            label="Next"
          >
            ›
          </PageButton>
          <PageButton
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            label="Last"
          >
            »
          </PageButton>
        </div>
      </div>
    </div>
  );
}
