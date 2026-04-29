import React from 'react';
import { Typography, Tag } from 'antd';
import { TableRowData } from '../../../../types';

interface NameCellProps {
  name: string;
  record?: TableRowData;
}

const NameCell: React.FC<NameCellProps> = ({ name, record }) => {
  const gstinCount = record?.children?.length || 0;
  const isPanLevel = record?.nodeType === 'PAN';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
        <Typography.Text strong style={{ flex: '1 1 auto', wordBreak: 'break-word' }}>
          {name}
        </Typography.Text>
        {isPanLevel && gstinCount > 0 && (
          <Tag color="blue" style={{ flexShrink: 0, marginTop: '2px' }}>
            {gstinCount} GSTIN{gstinCount !== 1 ? 'S' : ''}
          </Tag>
        )}
      </div>
    </div>
  );
};

export default React.memo(NameCell);
