import SilverHeatMap from './_components/SilverHeatMap';
import SilverMarketDataTable from './_components/SilverMarketDataTable';

export default async function SilverPage() {
  return (
    <>
      <div className="fi-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2 font-[800]">ماژول نقره — Pro</div>
      </div>
      <SilverMarketDataTable />
      <SilverHeatMap />
    </>
  );
}
