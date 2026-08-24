import React from "react";
import PriceCard from "@/components/price-card/price-card";
import { type CurrencyPriceListType } from "../_types/currency.interface";

type Props = {
  prices: CurrencyPriceListType;
  isSkeleton?: boolean;
};

const CurrencyPriceList: React.FC<Props> = ({ prices, isSkeleton }) => {
  return (
    <div
      className={`mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-3 ${isSkeleton} : 'skeleton' : ''`}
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

export default CurrencyPriceList;
