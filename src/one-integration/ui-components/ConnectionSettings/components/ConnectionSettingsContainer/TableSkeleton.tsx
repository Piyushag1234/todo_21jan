import React from 'react';
import { MaxTable, Skeleton } from '@cleartax/mtsg-ui';

export const TableSkeleton: React.FC<{
  className?: string;
  rowCount?: number;
  columnCount?: number;
}> = ({ className, rowCount = 4, columnCount = 6 }) => {
  return (
    <MaxTable
      columns={[
        ...Array(columnCount).fill({
          title: <Skeleton loading={true} />,
          render() {
            return <Skeleton loading={true} />;
          },
          width: 200,
        }),
      ]}
      data={[...Array(rowCount).fill({})]}
      configuration={{
        scroll: { x: '100%' },
        className: className,
      }}
    />
  );
};
