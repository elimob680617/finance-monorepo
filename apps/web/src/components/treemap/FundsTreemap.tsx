import { ResponsiveTreeMap } from '@nivo/treemap';
import { FundsTreemapProps } from './treemap.types';

// مقیاس رنگ واگرا: قرمز (منفی) ← خاکستری (صفر) ← سبز (مثبت)
// این تابع فقط برای prop رنگ خود Nivo هست — چون SVG fill به کلاس Tailwind نیاز به مقدار واقعی رنگ داره، نه className

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function shade(from: string, to: string, t: number) {
  const f = hexToRgb(from),
    tt = hexToRgb(to);
  const r = Math.round(f.r + (tt.r - f.r) * t);
  const g = Math.round(f.g + (tt.g - f.g) * t);
  const b = Math.round(f.b + (tt.b - f.b) * t);
  return `rgb(${r},${g},${b})`;
}

function colorForChange(change: number, domain = 10) {
  const clamped = Math.max(-domain, Math.min(domain, change));
  if (clamped >= 0) {
    const t = clamped / domain;
    return t < 0.5
      ? shade('#e7e6e1', '#4ade80', t * 2)
      : shade('#4ade80', '#16a34a', (t - 0.5) * 2);
  }
  const t = -clamped / domain;
  return t < 0.5 ? shade('#e7e6e1', '#f87171', t * 2) : shade('#f87171', '#dc2626', (t - 0.5) * 2);
}
export default function FundsHeatmapTreemap<T extends Record<string, any>>({
  instruments,
  idKey,
  labelKey,
  fullNameKey,
  valueKey,
  changeKey,
  title = 'نقشه‌ی صندوق‌ها — اندازه بر اساس ارزش معاملات، رنگ بر اساس تغییر ماهانه',
  height = 420,
}: FundsTreemapProps<T>) {
  // آیتم‌های تکراری با ins_code یکسان حذف می‌شن (آخرین مقدار نگه داشته می‌شه)
  const deduped = Array.from(new Map(instruments.map((i) => [i[idKey], i])).values());

  const data = {
    name: 'root',
    children: deduped.map((i) => ({
      name: i[labelKey],
      value: i[valueKey],
      change: i[changeKey],
      fullName: i[fullNameKey],
    })),
  };

  if (deduped.length === 0) {
    return (
      <div className="mx-auto flex h-[200px] w-full max-w-3xl items-center justify-center rounded-xl border border-neutral-200 text-xs text-neutral-500 dark:border-neutral-800">
        داده‌ای برای نمایش وجود ندارد
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h3 className="text-xs font-medium text-neutral-700 dark:text-neutral-200">{title}</h3>
        <div className="flex shrink-0 items-center gap-1 text-xs text-neutral-500">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#dc2626]" />
          منفی
          <span className="mr-2 inline-block h-3 w-3 rounded-sm border border-neutral-300 bg-[#e7e6e1]" />
          صفر
          <span className="mr-2 inline-block h-3 w-3 rounded-sm bg-[#16a34a]" />
          مثبت
        </div>
      </div>

      <div
        className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800"
        style={{ height, fontSize: '8px' }}
      >
        <ResponsiveTreeMap
          data={data}
          identity="name"
          value="value"
          valueFormat=".0f"
          tile="squarify"
          leavesOnly
          innerPadding={3}
          outerPadding={4}
          label={(node) => `${node.data.name}`}
          labelSkipSize={20}
          colors={(node) => colorForChange((node.data as any).change ?? 0)}
          borderColor={{ from: 'color', modifiers: [['darker', 0.4]] }}
          labelTextColor="#ffffff"
          tooltip={({ node }) => {
            const d = node.data as any;
            return (
              <div className="space-y-0.5 rounded-md border border-neutral-200 bg-white p-2 text-xs shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
                <p className="font-medium">{d.fullName}</p>
                <p className="text-neutral-600 dark:text-neutral-300">
                  ارزش معاملات: {d.value.toLocaleString('fa-IR')}
                </p>
                <p
                  className={
                    d.change >= 0
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }
                >
                  تغییر ماهانه: {d.change.toFixed(2)}%
                </p>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
