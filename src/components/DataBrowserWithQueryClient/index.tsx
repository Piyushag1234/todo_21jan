import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataBrowser from '../DataBrowser';

const DataBrowserWithQueryClient: React.FC = () => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <DataBrowser />
    </QueryClientProvider>
  );
};

export default DataBrowserWithQueryClient;
