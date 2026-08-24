export type PriceCardProps = {
  id: number;
  label: string;
  changePercent?: number;
  price: number;
  priceHigh?: number;
  priceLow?: number;
  direction?: 'high' | 'low';
};
