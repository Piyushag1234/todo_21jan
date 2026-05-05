import React from 'react';
import { Banner, BannerStatus } from '@cleartax/mint';
import { useFetchBusinessMapping } from '../../hooks/useFetchBusinessMapping';
import useBusinessMappingStore from '../../store';
import BusinessMappingHeader from '../BusinessMappingHeader';
import BusinessMappingTable from '../BusinessMappingTable';
import EditMappingDrawer from '../EditMappingDrawer';
import * as styles from './styles.module.scss';

const BusinessMappingContent: React.FC = () => {
  useFetchBusinessMapping();
  const { error } = useBusinessMappingStore();

  if (error) {
    return <Banner status={BannerStatus.Failure} text={error} />;
  }

  return (
    <div className={styles['business-mapping-container']}>
      <div className={styles['content-wrapper']}>
        <BusinessMappingHeader />
        <BusinessMappingTable />
        <EditMappingDrawer />
      </div>
    </div>
  );
};

export default BusinessMappingContent;
