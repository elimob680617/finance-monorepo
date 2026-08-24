import React from "react";
import PriceCard from "@/components/price-card/price-card";
import { GoldETFPriceListType } from "../_types/gold-etf.interface";

type Props = {
  prices: GoldETFPriceListType;
  isSkeleton?: boolean;
};

const GoldPriceList: React.FC<Props> = ({ prices, isSkeleton = false }) => {
  return (
    <div
      className={`mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-3 ${isSkeleton} ? 'skeleton' : ''`}
    >
      {prices?.indicators?.map((price) => (
        <PriceCard
          key={`price-${price.id}`}
          id={price.id}
          label={price.label_fa}
          changePercent={price?.change_percent}
          direction={price?.direction}
          price={price.price}
          priceLow={price?.low}
          priceHigh={price?.high}
        />
      ))}
    </div>
  );
};

export default GoldPriceList;
