"use client";

import HeaderSection from "@/components/header-section/header-section";
import { DataTable } from "@/components/table";
import { PlatformDataTableColumns } from "@/components/table/platform-data-table/columns-price-data-table";
import React from "react";
import { GoldPlatformItem } from "../_types/gold-etf.interface";
import { useGoldPlatformList } from "../_api/GetGoldETF";

const GoldPlatformDataTable: React.FC = () => {
  const { data } = useGoldPlatformList();
  const columns = PlatformDataTableColumns<GoldPlatformItem>();
  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="قیمت طلا در پلتفرم ها" />
        <DataTable columns={columns} data={data?.platforms || []} />
      </div>
    </section>
  );
};

export default GoldPlatformDataTable;
