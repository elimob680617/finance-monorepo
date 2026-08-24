export type FundsTreemapProps<T extends Record<string, any>> = {
  instruments: T[];
  idKey: keyof T;
  labelKey: keyof T;
  fullNameKey: keyof T;
  valueKey: keyof T;
  changeKey: keyof T;
  title?: string;
  height?: number;
};
