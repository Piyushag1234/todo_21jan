import React, { useState } from 'react';

// styles
import ReconStyles from 'framework/modules/run-recon-drawer/Style.module.scss';

// components
import { Stack, StackDirection, Text, Grid } from '@cleartax/mtsg-ui';

// icons
import { CalendarBlankIcon } from '@cleartax/icons';

//components
import { If } from '@cleartax/mint';
import { Tenant } from 'ingestion-ui-remote/IngestionUITypes';
import { convertDateString, ImportViaExcel, UseRunReconReturnType } from '@cleartax/clear-recon-ui-core';

//Types
import IngestionDrawer from '@/recons/components/IngestionDrawer';

const ImportSR: React.FC<UseRunReconReturnType> = ({ configState: { updatedRhsFilters }, reconProps }) => {
  const [openInjectionDrawer, setOpenIngestionDrawer] = useState<boolean>(false);
  const { orgId, externalNodeId, externalNodeType, product } = reconProps;
  const onImportClick = () => {
    setOpenIngestionDrawer(true);
  };
  return (
    <>
      <Stack direction={StackDirection.TopDown} className={`${ReconStyles['content-header']}`}>
        <Grid container>
          <Grid xs={7}>
            <Text className={`${ReconStyles['content-heading']}`}>{'Update Sales register'}</Text>
          </Grid>
        </Grid>
      </Stack>
      <Grid container className={`${ReconStyles['box-shadow']}`}>
        <Grid xs={7} className={`${ReconStyles['border-right']}`}>
          <Stack direction={StackDirection.LeftToRight} className={`${ReconStyles['p-9']} ${ReconStyles['p-left-16']}`}>
            <CalendarBlankIcon className={ReconStyles['icon-styles']} />
            <Text size='xsmall' colorClass={`text-gray-700 ${ReconStyles['info-text']}`}>
              Return Period
            </Text>
            <Text size='xsmall'>
              {convertDateString(
                updatedRhsFilters?.find((f) => f.filterKey === 'returnPeriod')?.filterValueStart || '',
                'MMYYYY',
              )}{' '}
              &rarr;{' '}
              {convertDateString(
                updatedRhsFilters?.find((f) => f.filterKey === 'returnPeriod')?.filterValueEnd || '',
                'MMYYYY',
              )}
            </Text>
          </Stack>
        </Grid>
      </Grid>
      <ImportViaExcel buttonText='Import' heading='Import SR via excel' onImportClick={onImportClick} />
      <If condition={openInjectionDrawer}>
        <IngestionDrawer
          setIsIngestionDrawerOpen={setOpenIngestionDrawer}
          ingestionTenant={Tenant.MaxItc}
          orgId={orgId}
          externalNodeId={externalNodeId}
          externalNodeType={externalNodeType}
          product={product}
        />
      </If>
    </>
  );
};

export default ImportSR;
