import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Create a singleton QueryClient instance
const queryClient = new QueryClient();

interface GlStreamQueryClientProviderProps {
  children: React.ReactNode;
}

export const GlStreamQueryClientProvider: React.FC<GlStreamQueryClientProviderProps> = ({ children }) => {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

export default GlStreamQueryClientProvider;
