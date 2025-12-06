import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DataBrowser from '../DataBrowser';

interface DataBrowserWithQueryClientProps {
  pageId?: string;
}

const DataBrowserWithQueryClient: React.FC<DataBrowserWithQueryClientProps> = ({ pageId }) => {
  const queryClient = new QueryClient();

  console.log('page id in wrapper', pageId);

  return (
    <QueryClientProvider client={queryClient}>
      <DataBrowser pageId={pageId} />
    </QueryClientProvider>
  );
};

export default DataBrowserWithQueryClient;
