import { Upload01SLabelIcon } from '@cleartax/ct-icons';
import { Button, If } from '@cleartax/mint';
import ImportFileDrawer from 'components/ImportFileDrawer';

import React from 'react';
import useToggle from 'utils/useToggle';

export const ImportFileButton: React.FC<{ refreshData?: () => void; ingestionTenant: string }> = ({
  refreshData,
  ingestionTenant,
}) => {
  const [enabled, toggle] = useToggle(false);

  return (
    <>
      <div>
        <Button
          text='Import File'
          hierarchy={'outlined-secondary'}
          size='sm'
          onClick={toggle}
          iconLeft={<Upload01SLabelIcon />}
        />
      </div>
      <If condition={enabled}>
        <ImportFileDrawer
          setIsIngestionDrawerOpen={toggle}
          ingestionTenant={ingestionTenant}
          refreshView={refreshData}
        />
      </If>
    </>
  );
};
