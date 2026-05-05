import React from 'react';
import { Banner, BannerStatus } from '@cleartax/mint';
import { useFetchBusinessMapping } from '../../hooks/useFetchBusinessMapping';
import BusinessMappingHeader from '../BusinessMappingHeader';
import BusinessMappingTable from '../BusinessMappingTable';
import EditMappingDrawer from '../EditMappingDrawer';
import * as styles from './styles.module.scss';

const BusinessMappingContent: React.FC = () => {
  const { isLoading, error } = useFetchBusinessMapping();

  if (error) {
    return <Banner status={BannerStatus.Failure} text={(error as Error).message} />;
  }

  return (
    <div className={styles['business-mapping-container']}>
      <div className={styles['content-wrapper']}>
        <BusinessMappingHeader />
        <BusinessMappingTable isLoading={isLoading} />
        <EditMappingDrawer />
      </div>
    </div>
  );
};

export default BusinessMappingContent;
