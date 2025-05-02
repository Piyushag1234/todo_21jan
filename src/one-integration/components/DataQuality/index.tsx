import React from 'react';
import { DataQualityProvider } from './states';
import DataQualityFlow from './components/DataQualityFlow';

const DataQuality: React.FC = () => {
  return (
    <DataQualityProvider>
      <DataQualityFlow />
    </DataQualityProvider>
  );
};

export default DataQuality;
