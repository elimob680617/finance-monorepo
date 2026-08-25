'use client';

import HeaderSection from '@/components/header-section/header-section';
import React, { Suspense } from 'react';
import CurrencyPriceList from './CurrencyPriceList';
import { useCurrencyPriceList } from '../_api/GetCurrency';

const CurrencyPrice: React.FC = () => {
  const { data: prices } = useCurrencyPriceList();
  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="قیمت های ارز / FX" />
        {/* <Suspense fallback={<CurrencyPriceList prices={} isSkeleton={true} />}>
          <CurrencyPriceList prices={prices!} />
        </Suspense> */}
        <CurrencyPriceList prices={prices!} />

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

export default CurrencyPrice;
