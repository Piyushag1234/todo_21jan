import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

interface VirtualTableWithProviderProps {
  children: React.ReactNode;
}

const VirtualTableProvider: React.FC<VirtualTableWithProviderProps> = ({ children }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

export default VirtualTableProvider;
