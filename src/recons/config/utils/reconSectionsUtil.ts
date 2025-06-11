import { ReconSection } from '@cleartax/clear-recon-ui-core';

export const createReconSections = (matchingType: string): ReconSection[] => {
  return [
    {
      name: 'summary',
      key: 1,
      showFilters: false,
      sortable: false,
      label: 'Summary',
      dataBrowserProduct: 'GL_STREAM',
      dataBrowserTenant: 'GL_STREAM',
      dataBrowserIdempotentKey: 'SUMMARY',
      matchingType: matchingType,
    },
    {
      name: 'document',
      key: 2,
      showFilters: true,
      sortable: true,
      label: 'Document',
      dataBrowserProduct: 'GL_STREAM',
      dataBrowserTenant: 'GL_STREAM',
      dataBrowserIdempotentKey: 'DOCUMENT',
      matchingType: matchingType,
    },
  ];
};
