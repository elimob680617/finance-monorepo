import { readData } from "@/core/http-service";
import { CurrencyPriceListType } from "../_types/currency.interface";
import { useQuery } from "@tanstack/react-query";

// Currency Price Rate Api
const getCurrencyPrice = (): Promise<CurrencyPriceListType> => {
  const url = `/rates/currency`;
  return readData(url);
};

export const useCurrencyPriceList = () => {
  const { data } = useQuery({
    queryKey: ["currencyPrice"],
    queryFn: () => getCurrencyPrice(),
  });
  return { data };
};

// Crypto Currency Price Api
// const getCryptoPriceDataTable = (): Promise<> => {
//   const url ='/crypto/usdt'
//   return readData(url)
// }

// export const useCryptoCurrencyPriceDataTable = () => {
//   const {data} = useQuery( {
//     queryKey:['cryptoPriceDataTable'],
//     queryFn:() => getCryptoPriceDataTable()
//   })
//   return data
// }
