"use client";

import React from "react";
import { DataTable } from "@/components/table";
import { useGoldETFMarketDataTable } from "../_api/GetGoldETF";
import { GoldETFMarketDataTableItem } from "../_types/gold-etf.interface";
import { MarketDataTableColumns } from "@/components/table/market-data-table/columns-market-data-table";
import HeaderSection from "@/components/header-section/header-section";

const GoldETFMarketDataTable: React.FC = () => {
  const { data } = useGoldETFMarketDataTable({
    param: {
      group: "gold",
    },
  });

  const columns = MarketDataTableColumns<GoldETFMarketDataTableItem>();

  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="صندوق های ETF طلا" />
        <DataTable columns={columns} data={data?.instruments || []} />
      </div>
    </section>
  );
};

export default GoldETFMarketDataTable;
