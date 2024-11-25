// import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';

import React from 'react';
import { ImportFileButton } from './ImportFileButton';

export const ImportFile: React.FC<{ refreshData?: () => void }> = ({ refreshData }) => {
  // const {
  //   tableState: { tableData = {} },
  // } = useDataBrowserTableState();
  const tableData: any = {}; // needs to be solved with data browser --shiva
  if (!tableData?.ingestionTenant) {
    return null;
  }
  return (
    <>
      <ImportFileButton refreshData={refreshData} ingestionTenant={tableData?.ingestionTenant} />
    </>
  );
};
