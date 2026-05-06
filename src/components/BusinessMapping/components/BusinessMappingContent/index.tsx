import React, { useRef, useState, useLayoutEffect } from 'react';
import { Banner, BannerStatus } from '@cleartax/mint';
import { useFetchBusinessMapping } from '../../hooks/useFetchBusinessMapping';
import BusinessMappingHeader from '../BusinessMappingHeader';
import BusinessMappingTable from '../BusinessMappingTable';
import EditMappingDrawer from '../EditMappingDrawer';
import { TABLE_HEADER_ROW_HEIGHT, TABLE_TOP_PADDING, BOTTOM_PADDING } from '../../config/constants';
import * as styles from './styles.module.scss';

const BusinessMappingContent: React.FC = () => {
  const { isLoading, error } = useFetchBusinessMapping();
  const containerRef = useRef<HTMLDivElement>(null);
  const pageHeaderRef = useRef<HTMLDivElement>(null);
  const [tableScrollHeight, setTableScrollHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const header = pageHeaderRef.current;
    if (container && header) {
      const containerTop = container.getBoundingClientRect().top;
      const headerHeight = header.offsetHeight;
      const available =
        window.innerHeight - containerTop - headerHeight - TABLE_TOP_PADDING - TABLE_HEADER_ROW_HEIGHT - BOTTOM_PADDING;
      setTableScrollHeight(Math.max(available, 200));
    }
  }, []);

  if (error) {
    return <Banner status={BannerStatus.Failure} text={(error as Error).message} />;
  }

  return (
    <div className={styles['business-mapping-container']} ref={containerRef}>
      <div className={styles['content-wrapper']}>
        <div className={styles['page-header']} ref={pageHeaderRef}>
          <BusinessMappingHeader />
        </div>
        {tableScrollHeight !== null && (
          <BusinessMappingTable isLoading={isLoading} scrollHeight={tableScrollHeight} />
        )}
        <EditMappingDrawer />
      </div>
    </div>
  );
};

export default BusinessMappingContent;
