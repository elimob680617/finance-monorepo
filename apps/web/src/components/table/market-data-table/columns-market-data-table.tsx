"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { formatPrice } from "@/utils/formatCurrency";

export const MarketDataTableColumns = <TColumn,>(): ColumnDef<TColumn>[] => [
  {
    id: "index",
    header: "رتبه",
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: "symbol_fa",
    header: "صندوق",
    cell: ({ row }) => (
      <span className="font-[700]">{row.getValue("symbol_fa")}</span>
    ),
    meta: { label: "صندوق" },
  },
  {
    accessorKey: "nav",
    header: "NAV",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="NAV" />,
    cell: ({ row }) => <div dir="ltr">{formatPrice(row.getValue("nav"))}</div>,
    meta: { label: "NAV" },
  },
  {
    accessorKey: "closing_price",
    header: "قیمت",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="قیمت" />,
    cell: ({ row }) => (
      <div dir="ltr">{formatPrice(row.getValue("closing_price"))}</div>
    ),
    meta: { label: "قیمت" },
  },
  {
    accessorKey: "premium",
    header: "پریمیوم",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="پریمیوم" />,
    cell: ({ row }) => <div dir="ltr">{row.getValue("premium")}</div>,
    meta: { label: "پریمیوم" },
  },
  {
    accessorKey: "change_percent",
    header: "روز",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="روز" />,
    cell: ({ row }) => {
      const value = row.getValue("change_percent") as number;
      const isPositive = value >= 0;
      return (
        value !== null && (
          <div
            dir="ltr"
            className={`${value > 0 ? "text-green-400" : value < 0 ? "text-red-500" : ""}`}
          >
            {isPositive ? `+` : ``}
            {value.toFixed(2)}%
          </div>
        )
      );
    },
    meta: { label: "روز" },
  },
  {
    accessorKey: "change_percent_month",
    header: "ماهانه",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="هفتگی" />,
    cell: ({ row }) => {
      const value = row.getValue("change_percent_month") as number;
      const isPositive = value >= 0;
      return (
        value !== null && (
          <div
            dir="ltr"
            className={`${value > 0 ? "text-green-400" : value < 0 ? "text-red-500" : ""}`}
          >
            {isPositive ? `+` : ``}
            {value.toFixed(2)}%
          </div>
        )
      );
    },
    meta: { label: "ماهانه" },
  },
  {
    accessorKey: "change_percent_year",
    header: "سالانه",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="ماهانه" />,
    cell: ({ row }) => {
      const value = row.getValue("change_percent_year") as number;
      const isPositive = value >= 0;
      return (
        value !== null && (
          <div
            dir="ltr"
            className={`${value > 0 ? "text-green-400" : value < 0 ? "text-red-500" : ""}`}
          >
            {isPositive ? `+` : ``}
            {value?.toFixed(2)}%
          </div>
        )
      );
    },
    meta: { label: "سالانه" },
  },
  {
    accessorKey: "volume",
    header: "حجم",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="حجم" />,
    cell: ({ row }) => <div dir="ltr">{row.getValue("volume")}</div>,
    meta: { label: "حجم" },
  },
  {
    accessorKey: "year_low4",
    header: "جریان",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="جریان" />,
    cell: ({ row }) => <div dir="ltr">{row.getValue("year_low4")}</div>,
    meta: { label: "جریان" },
  },
  {
    accessorKey: "AUM",
    header: "AUM",
    // header: ({ column }) => <DataTableColumnHeader column={column} title="AUM" />,
    cell: ({ row }) => <div dir="ltr">{row.getValue("AUM")}</div>,
    meta: { label: "" },
  },
];
