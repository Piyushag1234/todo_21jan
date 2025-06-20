import React from 'react';

// components
import GLReconConfigTable from '@/components/GLReconConfig/components/GLReconConfigTable';

// lazy import components
const ClearDataBrowserProviderWrapper = React.lazy(
  () => import('clear-data-viewer-remote/ClearDataBrowserProviderWrapper'),
);

const GLReconConfig: React.FC = () => {
  return (
    <ClearDataBrowserProviderWrapper>
      <GLReconConfigTable />
    </ClearDataBrowserProviderWrapper>
  );
};

export default GLReconConfig;
