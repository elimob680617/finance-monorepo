'use client';

import React, { Suspense } from 'react';
import { useSilverMarketDataTable } from '../_api/GetSilver';
import { MarketDataTableColumns } from '@/components/table/market-data-table/columns-market-data-table';
import { SilverMarketDataTableItem } from '../_types/silver.inteface';
import { DataTable } from '@/components/table';
import HeaderSection from '@/components/header-section/header-section';
import { SkeletonMarketDataTable } from '@/config/mock-data';

const SilverMarketDataTable: React.FC = () => {
  const { data } = useSilverMarketDataTable({
    param: {
      group: 'silver',
    },
  });

  const columns = MarketDataTableColumns<SilverMarketDataTableItem>();

  const markets = SkeletonMarketDataTable.markets;

  return (
    <section>
      <div className="fi-card p-4">
        <HeaderSection title="صندوق های نقره" />
        <Suspense fallback={<DataTable columns={columns} data={markets} isSkeleton={true} />}>
          <DataTable columns={columns} data={data?.instruments || []} />
        </Suspense>
      </div>
    </section>
  );
};

export default SilverMarketDataTable;
