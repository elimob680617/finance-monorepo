// components/FundsHeatmapTreemap.tsx
"use client";

import FundsHeatmapTreemap from "@/components/treemap/FundsTreemap";
import HeaderSection from "@/components/header-section/header-section";
import { useSilverMarketDataTable } from "../_api/GetSilver";

const SilverHeatMap: React.FC = () => {
  const { data: instruments } = useSilverMarketDataTable({
    param: {
      group: "silver",
    },
  });

  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="نمودار صندوق های نقره" />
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

export default SilverHeatMap;
