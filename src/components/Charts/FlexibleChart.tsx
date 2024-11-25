import React, { useState, useEffect, useMemo, useCallback, Suspense } from 'react';
import { FlexibleChartProps } from './types';
import { BarChartComponent } from './BarChart';
import { LineChartComponent } from './LineChart';
import { PieChartComponent } from './PieChart';
import { AreaChartComponent } from './AreaChart';
import { useFetchData } from '@/containers/ClearDataBrowser/queries/executeV2Controller';
import { useChartMetaData, useTableConfig } from '@/containers/ClearDataBrowser/queries/tableV2Controller';
import { UITableConfig, UITableConfigTemplateTypeEnum } from '@/clients/data-browser-api';
import {
  RLS_NOT_APPLICABLE,
  tableView,
  Tenant,
} from '@/containers/ClearDataBrowser/components/tables/TableContainer/types';
import { getSelectQueryStatement } from '@/containers/ClearDataBrowser/query/QueryGenerator';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LoaderBlueIcon } from '@cleartax/icons';

const getTransformedChartData = (metaData: any, data: any) => {
  return {
    data,
    metadata: metaData,
  };
};

function FlexibleChart({
  tenant,
  rls,
  customRenderer,
  dataType,
  idempotentKey,
  chartProps,
  chartDataType,
}: FlexibleChartProps): JSX.Element {
  const [chartData, setChartData] = useState<any>();

  const {
    data: metaData,
    isFetching: loadingMetaData,
    error: metaDataError,
  } = useChartMetaData(getOrgIdFromStorage(), getWorkspaceIdFromStorage(), 'GST_REPORTS' as Tenant, chartDataType);

  const { data: tableConfigData, error: configError } = useTableConfig(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    tableView,
    dataType as any,
    idempotentKey,
  );

  const tablesData = useMemo(() => tableConfigData?.data ?? ({} as UITableConfig), [tableConfigData]);

  const {
    data: summaryData,
    isFetching: loadingSummaryData,
    error: summaryError,
  } = useFetchData(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    getSelectQueryStatement({
      tableId: tablesData?.id,
      templateType: UITableConfigTemplateTypeEnum.Query,
      fields: (tablesData?.columnConfigs || []).map((config) => config.column),
      sorting: [],
      size: 15,
    }),
    rls?.token || RLS_NOT_APPLICABLE,
    !!tableConfigData && !!metaData,
  );

  useEffect(() => {
    if (metaData) {
      const transformedChartData = getTransformedChartData(metaData?.data?.chartConfig?.[0], summaryData?.data?.rows);
      setChartData(transformedChartData);
    }
  }, [metaData, summaryData]);

  const error: boolean = useMemo(
    () => !!configError || !!metaDataError || !!summaryError,
    [configError, metaDataError, summaryError],
  );

  const isLoading = useMemo(() => loadingMetaData || loadingSummaryData, [loadingMetaData, loadingSummaryData]);

  const renderChart = useCallback(() => {
    if (!chartData) return null;
    if (chartData?.data?.length === 0)
      return <div className='flex h-full items-center justify-center text-destructive'>No Data</div>;

    switch (metaData?.data?.chartConfig?.[0]?.chartType) {
      case 'bar':
        return <BarChartComponent chartResponse={chartData} {...chartProps} key={'unique'} />;
      case 'line':
        return <LineChartComponent {...chartData} />;
      case 'pie':
        return <PieChartComponent {...chartData} />;
      case 'area':
        return <AreaChartComponent {...chartData} />;
      default: {
        console.error('Invalid chart type');
        return null;
      }
    }
  }, [chartData, metaData]);

  if (customRenderer) {
    return customRenderer(chartData, isLoading, error) as JSX.Element;
  }

  return (
    <div className='w-full h-[350px]' style={{ height: '350px' }}>
      {isLoading ? (
        <div className='flex h-full items-center justify-center'>
          <LoaderBlueIcon className='h-8 w-8 animate-spin' />
        </div>
      ) : error ? (
        <div className='flex h-full items-center justify-center text-destructive'>Something went wrong</div>
      ) : (
        renderChart()
      )}
    </div>
  );
}

const WrappedFlexibleChalt: React.FC<FlexibleChartProps> = (props) => {
  const queryClient = new QueryClient();
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <QueryClientProvider client={queryClient}>
        <FlexibleChart {...props} />
      </QueryClientProvider>
    </Suspense>
  );
};

export { WrappedFlexibleChalt as FlexibleChart };
