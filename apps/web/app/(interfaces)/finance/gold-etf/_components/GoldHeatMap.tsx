// components/FundsHeatmapTreemap.tsx
"use client";

import FundsHeatmapTreemap from "@/components/treemap/FundsTreemap";
import { useGoldETFMarketDataTable } from "../_api/GetGoldETF";
import HeaderSection from "@/components/header-section/header-section";

const GoldHeatMap: React.FC = () => {
  const { data: instruments } = useGoldETFMarketDataTable({
    param: {
      group: "gold",
    },
  });

  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="نمودار صندوق های طلا" />
        {instruments && (
          <FundsHeatmapTreemap
            instruments={instruments.instruments}
            idKey="ins_code"
            labelKey="symbol_fa"
            fullNameKey="short_name"
            valueKey="volume"
            changeKey="change_percent_month"
          />
        )}
      </div>
    </section>
  );
};

export default GoldHeatMap;
