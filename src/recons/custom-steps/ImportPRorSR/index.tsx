import React, { useCallback, useEffect, useRef, useState } from 'react';

// styles
import * as ReconStyles from 'recons/styles/ReconStyles/Style.module.scss';

// components
import { Stack, StackDirection, Text, Grid } from '@cleartax/mtsg-ui';

// icons
import { CalendarBlankIcon } from '@cleartax/icons';

//components
import { If } from '@cleartax/mint';
import { Tenant } from 'ingestion-ui-remote/IngestionUITypes';
import IngestionDrawer from '@/recons/components/IngestionDrawer';
import {
  UseRunReconReturnType,
  convertDateString,
  ImportViaExcel,
  CurrentMatchingInfoMatchTypeEnum,
} from '@cleartax/clear-recon-ui-core';
import { INGESTION_EXIT_ACTION } from '@/recons/components/IngestionDrawer/constants';

const ImportPRorSR: React.FC<UseRunReconReturnType> = ({
  configState: { updatedRhsFilters },
  reconProps,
  stepCallback,
  stepState,
  steps,
}) => {
  const [openIngestionDrawer, setOpenIngestionDrawer] = useState<boolean>(false);
  const { orgId, externalNodeId, externalNodeType, product, matchType } = reconProps;

  const returnPeriodStart = updatedRhsFilters?.find((f) => f.filterKey === 'returnPeriod')?.filterValueStart || '';
  const returnPeriodEnd = updatedRhsFilters?.find((f) => f.filterKey === 'returnPeriod')?.filterValueEnd || '';

  const handleIngestionStatusSuccess = useCallback(
    (status: INGESTION_EXIT_ACTION) => {
      if (status === INGESTION_EXIT_ACTION.SUCCESS) steps.gotoNextStep();
    },
    [steps],
  );

  const onImportClick = useCallback(() => {
    setOpenIngestionDrawer(!openIngestionDrawer);
  }, [openIngestionDrawer]);

  const onIngestionClose = useCallback(
    (ingestionOpenOrClose: boolean) => {
      setOpenIngestionDrawer(ingestionOpenOrClose);
      if (stepState) stepCallback?.();
    },
    [stepCallback, stepState],
  );

  const hasRunRef = useRef(false);

  useEffect(() => {
    if (stepState === false) {
      hasRunRef.current = false;
    }
  }, [stepState]);

  useEffect(() => {
    if (!hasRunRef.current && stepState === true) {
      hasRunRef.current = true;
      setOpenIngestionDrawer(true);
    }
  }, [stepState]); // TODO: Need to fix this in core library CC: @devoficial

  const isPurchaseType =
    matchType === CurrentMatchingInfoMatchTypeEnum.IndExpGlVsPr ||
    matchType === CurrentMatchingInfoMatchTypeEnum.IndGlVsPr;

  return (
    <>
      <Stack direction={StackDirection.TopDown} className={`${ReconStyles['content-header']}`}>
        <Grid container>
          <Grid xs={7}>
            <Text className={`${ReconStyles['content-heading']}`}>
              {isPurchaseType ? 'Update Purchase register' : 'Update Sales register'}
            </Text>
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
              {convertDateString(returnPeriodStart, 'MMYYYY')} &rarr; {convertDateString(returnPeriodEnd, 'MMYYYY')}
            </Text>
          </Stack>
        </Grid>
      </Grid>
      <ImportViaExcel
        buttonText='Import'
        heading={isPurchaseType ? 'Import PR via excel' : 'Import SR via excel'}
        onImportClick={onImportClick}
      />
      <If condition={openIngestionDrawer}>
        <IngestionDrawer
          setIsIngestionDrawerOpen={onIngestionClose}
          ingestionTenant={isPurchaseType ? Tenant.MaxItc : Tenant.GSTSALES}
          orgId={orgId}
          externalNodeId={externalNodeId}
          externalNodeType={externalNodeType}
          product={product}
          multiGstin={true}
          onIngestionStatusSuccess={handleIngestionStatusSuccess}
          returnPeriodStart={returnPeriodStart}
          returnPeriodEnd={returnPeriodEnd}
        />
      </If>
    </>
  );
};

export default ImportPRorSR;
