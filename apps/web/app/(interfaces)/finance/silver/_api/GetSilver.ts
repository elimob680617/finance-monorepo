import { readData } from '@/core/http-service';
import { SilverMarketDataTableList } from '../_types/silver.inteface';
import { useQuery } from '@tanstack/react-query';

type GetSilverMarketDataTableOptions = {
  param: {
    group: string;
  };
};

const getSilverMarketDataTable = ({
  param,
}: GetSilverMarketDataTableOptions): Promise<SilverMarketDataTableList> => {
  const { group } = param;
  const url = `/commodities/${group}`;
  return readData(url);
};

export const useSilverMarketDataTable = ({ param }: GetSilverMarketDataTableOptions) => {
  const { data } = useQuery({
    queryKey: ['silverMarketDataTable'],
    queryFn: () => getSilverMarketDataTable({ param }),
  });
  return { data };
};
