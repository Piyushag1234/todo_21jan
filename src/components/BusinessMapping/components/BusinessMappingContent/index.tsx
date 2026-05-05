import React, { useEffect } from 'react';
import { Space, Alert } from 'antd';
import { useFetchBusinessMapping } from '../../hooks/useFetchBusinessMapping';
import useBusinessMappingStore from '../../store';
import BusinessMappingHeader from '../BusinessMappingHeader';
import BusinessMappingTable from '../BusinessMappingTable';
import EditMappingDrawer from '../EditMappingDrawer';
import * as styles from './styles.module.scss';

const BusinessMappingContent: React.FC = () => {
  const { fetchBusinessMapping } = useFetchBusinessMapping();
  const { error } = useBusinessMappingStore();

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
      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div className={styles['header-section']}>
          <BusinessMappingHeader />
        </div>
        <div className={styles['table-section']}>
          <BusinessMappingTable />
        </div>
        <EditMappingDrawer />
      </div>
    </div>
  );
};

export default BusinessMappingContent;
