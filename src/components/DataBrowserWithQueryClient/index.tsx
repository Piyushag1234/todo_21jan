import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataBrowser from '../DataBrowser';

interface DataBrowserWithQueryClientProps {
  pageId?: string;
  product: string;
}

const DataBrowserWithQueryClient: React.FC<DataBrowserWithQueryClientProps> = ({ pageId, product }) => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <DataBrowser pageId={pageId} product={product} />
    </QueryClientProvider>
  );
};

export default DataBrowserWithQueryClient;
