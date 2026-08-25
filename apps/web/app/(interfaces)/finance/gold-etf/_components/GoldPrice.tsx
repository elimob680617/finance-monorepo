'use client';

import React, { Suspense } from 'react';
import { useGoldETFPriceList } from '../_api/GetGoldETF';
import HeaderSection from '@/components/header-section/header-section';
import GoldPriceList from './GoldPriceList';

const GoldPrice: React.FC = () => {
  const { data: prices } = useGoldETFPriceList();
  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="قیمت های طلا و سکه" />
        {/* <Suspense fallback={<GoldPriceList prices={} isSkeleton={true} />}>
          <GoldPriceList prices={prices!} />
        </Suspense> */}
        <GoldPriceList prices={prices!} />
        {/* <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-3">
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
        </div> */}
      </div>
    </section>
  );
};

export default GoldPrice;
