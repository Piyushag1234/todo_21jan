import React from 'react';
import { BusinessMappingProvider } from './states';
import BusinessMappingContent from './components/BusinessMappingContent';

const BusinessMappingComponent: React.FC = () => (
  <BusinessMappingProvider>
    <BusinessMappingContent />
  </BusinessMappingProvider>
);

export default BusinessMappingComponent;
