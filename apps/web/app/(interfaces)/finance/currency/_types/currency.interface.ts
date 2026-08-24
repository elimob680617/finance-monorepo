export interface CurrencyPriceItem {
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

export interface CurrencyPriceListType {
  indicators: CurrencyPriceItem[];
}
