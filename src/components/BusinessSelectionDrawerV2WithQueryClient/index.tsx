import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BusinessSelectionDrawerV2, BusinessSelectionDrawerV2Props } from '../BusinessSelectionDrawerV2';

const BusinessSelectionDrawerV2WithQueryClient: React.FC<BusinessSelectionDrawerV2Props> = (props) => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BusinessSelectionDrawerV2 {...props} />
    </QueryClientProvider>
  );
};

export default BusinessSelectionDrawerV2WithQueryClient;
