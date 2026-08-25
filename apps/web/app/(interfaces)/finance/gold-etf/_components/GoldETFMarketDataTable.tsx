'use client';

import React, { Suspense } from 'react';
import { DataTable } from '@/components/table';
import { useGoldETFMarketDataTable } from '../_api/GetGoldETF';
import { GoldETFMarketDataTableItem } from '../_types/gold-etf.interface';
import { MarketDataTableColumns } from '@/components/table/market-data-table/columns-market-data-table';
import HeaderSection from '@/components/header-section/header-section';
import { SkeletonMarketDataTable } from '@/config/mock-data';

const GoldETFMarketDataTable: React.FC = () => {
  const { data } = useGoldETFMarketDataTable({
    param: {
      group: 'gold',
    },
  });

  const columns = MarketDataTableColumns<GoldETFMarketDataTableItem>();

  const markets = SkeletonMarketDataTable.markets;

  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="صندوق های ETF طلا" />
        <Suspense fallback={<DataTable columns={columns} data={markets} isSkeleton={true} />}>
          <DataTable columns={columns} data={data?.instruments || []} />
        </Suspense>
      </div>
    </section>
  );
};

export default GoldETFMarketDataTable;
