import { UIChartConfig, UITableConfigDataTypeEnum } from '@/clients/data-browser-api';
import { RlsTokenInterface, Tenant } from '@/containers/ClearDataBrowser/components/tables/TableContainer/types';

export type ChartDataPoint = {
  [key: string]: string | number;
};
export type axisInfo = {
  key: string;
  label: string;
};
export type ChartMetadata = {
    chartType: "bar" | "line" | "pie" | "area"; // add other chart types as needed
    title: string;
    height?: number;
    fontsize?: number;
    showCartesianGrid?: boolean;
    xaxis: Array<{
        key: string;
        label: string;
    }>;
    yaxis: Array<{
        key: string;
        label: string;
    }>;
    description: string;
};

export type ChartResponse = {
  data: ChartDataPoint[];
  metadata: ChartMetadata;
};

export type BarChartProps = {
  chartResponse: ChartResponse;
  XtickFormatter: ((value: any, index: number) => string);
  YtickFormatter: ((value: any, index: number) => string);
  showYLabel?: boolean;
}

export type FlexibleChartProps = {
  dataType: any;
  tenant: any;
  rls?: RlsTokenInterface;
  customRenderer?: (chartData: ChartResponse | null, isLoading: boolean, error: boolean | null) => React.ReactNode;
  onDataLoaded?: (chartData: ChartResponse) => void;
  idempotentKey?: string;
  chartProps?: any;
  chartDataType: any;
};

export type ChartCardProps = {
  dataEndpoint?: string;
  tenant: string;
  rls?: RlsTokenInterface;
  footer?: (chartData: ChartResponse | null) => React.ReactNode;
  dataType?: UITableConfigDataTypeEnum;
  idempotentKey?: string;
};
