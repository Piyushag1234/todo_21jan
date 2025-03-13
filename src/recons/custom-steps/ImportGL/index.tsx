import React, { useCallback, useEffect, useRef, useState } from 'react';
import moment from 'moment';
import get from 'lodash/get';

// styles
import * as ReconStyles from 'recons/styles/ReconStyles/Style.module.scss';

//components
import { Grid, If, Stack, StackDirection, Text } from '@cleartax/mtsg-ui';

// icons
import { CalendarBlankIcon } from '@cleartax/icons';

// types
import { Tenant } from 'ingestion-ui-remote/IngestionUITypes';
import IngestionDrawer from '@/recons/components/IngestionDrawer';
import {
  UseRunReconReturnType,
  ReconRequestDtoMatchTypeEnum,
  ImportViaExcel,
  CurrentMatchingInfoNodeTypeEnum,
} from '@cleartax/clear-recon-ui-core';
import { useTrackGLReconEvent } from '@/recons/funnelMetrics/useTrackGLReconEvent';
import { GLReconEventNames } from '@/recons/funnelMetrics/eventNames';
import { INGESTION_EXIT_ACTION } from '@/recons/components/IngestionDrawer/constants';
import { IngestionProduct } from '@/recons/constants';

const ImportGL: React.FC<UseRunReconReturnType> = ({
  configState,
  reconProps: { orgId = '', reconType, currentMatchingInfo },
  stepCallback,
  stepState,
  steps,
}) => {
  const [openIngestionDrawer, setOpenIngestionDrawer] = useState<boolean>(false);
  const { updatedLhsFilters } = configState;

  const trackGLReconEvent = useTrackGLReconEvent({
    reconType: reconType as string,
    reconId: currentMatchingInfo?.data?.data?.payload?.taskId,
  });

  let headerText;

  switch (reconType) {
    case ReconRequestDtoMatchTypeEnum.IndGlVsPr:
      headerText = 'Update Input/receivable GL';
      break;
    case ReconRequestDtoMatchTypeEnum.IndGlVsSr:
      headerText = 'Update Output tax/Payable GL';
      break;
    case ReconRequestDtoMatchTypeEnum.IndRevGlVsSr:
      headerText = 'Update Revenue GL';
      break;
    case ReconRequestDtoMatchTypeEnum.IndExpGlVsPr:
      headerText = 'Update Expense GL';
      break;
    case ReconRequestDtoMatchTypeEnum.IndGlVsTdp:
      headerText = 'Update TDS Payable GL';
      break;
    default:
      headerText = 'Update GL';
      break;
  }

  const handleIngestionStatusSuccess = useCallback(
    (status: INGESTION_EXIT_ACTION) => {
      if (status === INGESTION_EXIT_ACTION.SUCCESS) steps.gotoNextStep();
    },
    [steps],
  );

  const onImportClick = useCallback(() => {
    setOpenIngestionDrawer(!openIngestionDrawer);
    trackGLReconEvent(GLReconEventNames.gl_recon_run_recon_import_gl_click, {});
  }, [openIngestionDrawer, trackGLReconEvent]);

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

  const postingDateRange = (updatedLhsFilters || []).find((v: any) => get(v, 'filterKey') === 'postingdate');

  return (
    <>
      <>
        <Stack direction={StackDirection.TopDown} className={`${ReconStyles['content-header']}`}>
          <Grid container>
            <Grid xs={12}>
              <Text className={`${ReconStyles['content-heading']}`}>{headerText}</Text>
            </Grid>
          </Grid>
        </Stack>
        <Grid container className={`${ReconStyles['box-shadow']}`}>
          <Grid xs={7}>
            <Stack
              direction={StackDirection.LeftToRight}
              className={`${ReconStyles['p-9']} ${ReconStyles['p-left-16']} ${ReconStyles['space-between']}`}
            >
              <CalendarBlankIcon className={ReconStyles['icon-styles']} />
              <Text size='xsmall' colorClass={`text-gray-700`}>
                Posting date range{' '}
              </Text>
              <Text size='xsmall'>
                {' '}
                {moment(get(postingDateRange, 'filterValueStart')).format(`MMM'YY`)} &rarr;{' '}
                {moment(get(postingDateRange, 'filterValueEnd')).format(`MMM'YY`)}
              </Text>
            </Stack>
          </Grid>
        </Grid>
        <ImportViaExcel
          buttonText='Import'
          heading='Import via excel'
          subHeading='recommended for non integrated users'
          onImportClick={onImportClick}
        />
      </>
      <If condition={openIngestionDrawer}>
        <IngestionDrawer
          setIsIngestionDrawerOpen={onIngestionClose}
          ingestionTenant={Tenant.GENERALLEDGER}
          product={IngestionProduct.GL_STREAM}
          orgId={orgId}
          externalNodeId={orgId}
          externalNodeType={CurrentMatchingInfoNodeTypeEnum.Organisation}
          onIngestionStatusSuccess={handleIngestionStatusSuccess}
        />
      </If>
    </>
  );
};

export default ImportGL;
