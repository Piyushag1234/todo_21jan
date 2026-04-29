import React, { useEffect } from 'react';
import { Space, Alert } from 'antd';
import { useFetchBusinessMapping } from '../../hooks/useFetchBusinessMapping';
import { useBusinessMappingContext } from '../../states';
import BusinessMappingHeader from '../BusinessMappingHeader';
import BusinessMappingTable from '../BusinessMappingTable';
import EditMappingDrawer from '../EditMappingDrawer';
import * as styles from './styles.module.scss';

const BusinessMappingContent: React.FC = () => {
  const { fetchBusinessMapping } = useFetchBusinessMapping();
  const { businessMappingState } = useBusinessMappingContext();
  const { error } = businessMappingState;

  useEffect(() => {
    fetchBusinessMapping();
  }, [fetchBusinessMapping]);

  if (error) {
    return (
      <Alert
        message="Error Loading Data"
        description={error}
        type="error"
        showIcon
        style={{ margin: '20px 0' }}
      />
    );
  }

  return (
    <div className={styles['business-mapping-container']}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        <Space direction="vertical" style={{ width: '100%' }} size={0}>
          <BusinessMappingHeader />
          <BusinessMappingTable />
          <EditMappingDrawer />
        </Space>
      </div>
    </div>
  );
};

export default BusinessMappingContent;
