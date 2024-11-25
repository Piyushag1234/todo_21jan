import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';

import React from 'react';
import { ImportFileButton } from './ImportFileButton';

export const ImportFile: React.FC<{ refreshData?: () => void }> = ({ refreshData }) => {
  const {
    tableState: { tableData = {} },
  } = useDataBrowserTableState();

  if (!tableData?.ingestionTenant) {
    return null;
  }
  return (
    <>
      <ImportFileButton refreshData={refreshData} ingestionTenant={tableData?.ingestionTenant} />
    </>
  );
};
