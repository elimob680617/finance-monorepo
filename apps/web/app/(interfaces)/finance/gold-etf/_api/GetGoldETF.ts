import { readData } from "@/core/http-service";
import {
  GoldETFMarketDataTableList,
  GoldETFPriceListType,
  GoldPlatformDataTableList,
} from "../_types/gold-etf.interface";
import { useQuery } from "@tanstack/react-query";

type GetMarketDataTableOptions = {
  param: {
    group: string;
  };
};

// Gold market data table Api
const getGoldETFMarketDataTable = ({
  param,
}: GetMarketDataTableOptions): Promise<GoldETFMarketDataTableList> => {
  const { group } = param;
  const url = `/commodities/${group}`;
  return readData(url);
};

export const useGoldETFMarketDataTable = ({
  param,
}: GetMarketDataTableOptions) => {
  const { data } = useQuery({
    queryKey: ["goldETF"],
    queryFn: () => getGoldETFMarketDataTable({ param }),
  });

  return { data };
};

// Gold Price Rate Api
const getGoldETFPrice = (): Promise<GoldETFPriceListType> => {
  const url = `/rates/gold`;
  return readData(url);
};

export const useGoldETFPriceList = () => {
  const { data } = useQuery({
    queryKey: ["goldETFPrice"],
    queryFn: () => getGoldETFPrice(),
  });
  return { data };
};

// Gold Platform Data Table Api

const getGoldETFPlatformDataTable = (): Promise<GoldPlatformDataTableList> => {
  const url = "/commodities/gold/platforms";
  return readData(url);
};

export const useGoldPlatformList = () => {
  const { data } = useQuery({
    queryKey: ["goldPlatforms"],
    queryFn: () => getGoldETFPlatformDataTable(),
  });

  return { data };
};
