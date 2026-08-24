import GoldETFMarketDataTable from './_components/GoldETFMarketDataTable';
import GoldHeatMap from './_components/GoldHeatMap';
import GoldPlatformDataTable from './_components/GoldPlatformDataTable';
import GoldPrice from './_components/GoldPrice';

export default async function GoldETFPage() {
  return (
    <>
      <div className="fi-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2 font-[800]">ماژول ETF طلا — Pro</div>
      </div>
      {/* <GoldPrice /> */}
      <GoldETFMarketDataTable />
      <GoldHeatMap />
      <GoldPlatformDataTable />
    </>
  );
}
