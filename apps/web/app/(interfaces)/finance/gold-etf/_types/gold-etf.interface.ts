export interface GoldETFMarketDataTableItem {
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

export interface GoldETFMarketDataTableList {
  instruments: GoldETFMarketDataTableItem[];
}

// Gold Price Type
export interface GoldETFPriceItem {
  id: number;
  key: string;
  label_en: string;
  label_fa: string;
  price: number;
  open: number;
  high: number;
  low: number;
  change_amount: number;
  change_percent: number;
  direction: 'high' | 'low';
}

export interface GoldETFPriceListType {
  indicators: GoldETFPriceItem[];
}

// Gold Platform Type
export interface GoldPlatformItem {
  id: number;
  platform: string;
  name_fa: string;
  buy_price: number;
  sell_price: number;
  buy_price_toman: number;
  sell_price_toman: number;
}

export interface GoldPlatformDataTableList {
  platforms: GoldPlatformItem[];
}
