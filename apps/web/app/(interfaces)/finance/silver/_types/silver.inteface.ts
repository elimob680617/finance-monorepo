export interface SilverMarketDataTableItem {
  ins_code: string;
  isin: string;
  group: string;
  short_name: string;
  symbol_fa: string;
  full_name: string;
  last_price: number;
  closing_price: number;
  previous_close: number;
  open_price: number;
  day_low: number;
  day_high: number;
  change_amount: number;
  change_percent: number;
  change_percent_month: number;
  change_percent_year: number;
  volume: number;
  value: number;
  trade_count: number;
  avg_volume_5d: number;
  nav: number;
  week_low: number;
  week_high: number;
  year_low: number;
  year_high: number;
  units_issued: number;
  trading_status: string;
  price_band_min: number;
  price_band_max: number;
  redemption_price: number;
  subscription_price: number;
  fetched_at: string;
}
export interface SilverMarketDataTableList {
  instruments: SilverMarketDataTableItem[];
}
