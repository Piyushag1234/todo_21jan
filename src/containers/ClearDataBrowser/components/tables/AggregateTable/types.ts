import { ColumnDef } from '@tanstack/react-table';

export type AggregateTableProps = {
  data: any[];
  columns: ColumnDef<any>[];
  isLoadingData: boolean;
  containerClassname?: string;
};
