import React from 'react';
import { Space, Typography } from 'antd';
import { TableRowData } from '../../../../types';

interface TextCellProps {
  record: TableRowData;
}

const TextCell: React.FC<TextCellProps> = ({ record }) => {
  return (
    <Space direction="vertical" size={0}>
      {record.dataType === 'PAN' && record.pan && (
        <div>
          <Typography.Text type="secondary" style={{ fontSize: '12px' }}>
            PAN:
          </Typography.Text>{' '}
          <Typography.Text code>{record.pan}</Typography.Text>
        </div>
      )}
      {record.dataType === 'GSTIN' && record.gstin && (
        <div>
          <Typography.Text type="secondary" style={{ fontSize: '12px' }}>
            GSTIN:
          </Typography.Text>{' '}
          <Typography.Text code>{record.gstin}</Typography.Text>
        </div>
      )}
      {record.dataType === 'PAN' && record.gstin && (
        <div>
          <Typography.Text type="secondary" style={{ fontSize: '12px' }}>
            GSTIN:
          </Typography.Text>{' '}
          <Typography.Text code>{record.gstin}</Typography.Text>
        </div>
      )}
      {!record.pan && !record.gstin && <Typography.Text>-</Typography.Text>}
    </Space>
  );
};

export default React.memo(TextCell);
