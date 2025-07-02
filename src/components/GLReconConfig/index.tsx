import React from 'react';

// components
import GLReconConfigTable from '@/components/GLReconConfig/components/GLReconConfigTable';

// types
import { Product } from '../DataBrowser/types';

// lazy import components
const ClearDataBrowserProviderWrapper = React.lazy(
  () => import('clear-data-viewer-remote/ClearDataBrowserProviderWrapper'),
);

const GLReconConfig: React.FC = () => {
  return (
    <ClearDataBrowserProviderWrapper product={Product.GL_STREAM}>
      <GLReconConfigTable />
    </ClearDataBrowserProviderWrapper>
  );
};

export default GLReconConfig;
