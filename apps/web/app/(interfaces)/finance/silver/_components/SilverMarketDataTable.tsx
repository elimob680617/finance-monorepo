"use client";

import React from "react";
import { useSilverMarketDataTable } from "../_api/GetSilver";
import { MarketDataTableColumns } from "@/components/table/market-data-table/columns-market-data-table";
import { SilverMarketDataTableItem } from "../_types/silver.inteface";
import { DataTable } from "@/components/table";
import HeaderSection from "@/components/header-section/header-section";

const SilverMarketDataTable: React.FC = () => {
  const { data } = useSilverMarketDataTable({
    param: {
      group: "silver",
    },
  });

  const columns = MarketDataTableColumns<SilverMarketDataTableItem>();
  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="صندوق های نقره" />
        <DataTable columns={columns} data={data?.instruments || []} />
      </div>
    </section>
  );
};

export default SilverMarketDataTable;
