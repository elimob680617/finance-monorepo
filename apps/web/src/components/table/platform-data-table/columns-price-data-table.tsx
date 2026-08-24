"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { formatPrice } from "@/utils/formatCurrency";

export const PlatformDataTableColumns = <TColumn,>(): ColumnDef<TColumn>[] => [
  {
    id: "index",
    header: "رتبه",
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: "name_fa",
    header: "پلتفرم",
    cell: ({ row }) => (
      <span className="font-[700]">{row.getValue("name_fa")}</span>
    ),
    meta: { label: "پلتفرم" },
  },
  {
    accessorKey: "buy_price",
    header: "قیمت خرید",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="NAV" />,
    cell: ({ row }) => (
      <div dir="ltr">{formatPrice(row.getValue("buy_price"))}</div>
    ),
    meta: { label: "قیمت خرید" },
  },
  {
    accessorKey: "sell_price",
    header: "قیمت فروش",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="قیمت" />,
    cell: ({ row }) => (
      <div dir="ltr">{formatPrice(row.getValue("sell_price"))}</div>
    ),
    meta: { label: "قیمت فروش" },
  },
  // {
  //   accessorKey: 'change_percent',
  //   header: 'اسپرد',
  //   // header: ({ column }) => <DataTableColumnHeader column={column} title="روز" />,
  //   cell: ({ row }) => {
  //     const value = row.getValue('change_percent') as number;
  //     const isPositive = value >= 0;
  //     return (
  //       value !== null && (
  //         <div
  //           dir="ltr"
  //           className={`${value > 0 ? 'text-green-400' : value < 0 ? 'text-red-500' : ''}`}
  //         >
  //           {isPositive ? `+` : ``}
  //           {value.toFixed(2)}%
  //         </div>
  //       )
  //     );
  //   },
  //   meta: { label: 'اسپرد' },
  // },
];
