import React from 'react';
// components
import { PageLayoutHeaders, Stack, StackDirection } from '@cleartax/mint';
import InputDetailsCard from 'one-integration/components/commons/CollapsibleCard';
import DownloadPackage from './DownloadPackage';
import ErpConfiguration from './ErpConfiguration';
import EstablishConnection from './EstablishConnection';
// styles
import * as Styles from '../../InputConnectionDetails.module.scss';
import { SetUpERPStepConfig, SetUpERPStepEnum, SetupERPHeaderProps } from './constants';
import PatFileConfiguration from './PatFileConfiguration';
import StepsToDo from './StepsToDo';
import { Button } from '@cleartax/mtsg-ui';
import { useLocationQuery } from '@cleartax/ui-repo';
import { useHistory } from 'react-router-dom';
import { InputConnectionStepEnum } from '../InputConnectionSteps';

const SetupErp: React.FC = () => {
  const { newQuery } = useLocationQuery();
  const history = useHistory();

  const proceedToEstablishConnection = () => {
    history.push({
      search: newQuery({ step: `${InputConnectionStepEnum.VALIDATE_CONNECTION}` }),
    });
  };
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
      <PageLayoutHeaders headerProps={SetupERPHeaderProps} />
      <Stack direction={StackDirection.TopDown} className={Styles['form-box']}>
        <InputDetailsCard
          isCollapsible={false}
          defaultOpen={true}
          headerConfig={SetUpERPStepConfig[SetUpERPStepEnum.ERP_CONFIGURATION]}
        >
          <ErpConfiguration />
        </InputDetailsCard>
        <InputDetailsCard headerConfig={SetUpERPStepConfig[SetUpERPStepEnum.DOWNLOAD_PACKAGE]}>
          <DownloadPackage />
        </InputDetailsCard>
        <InputDetailsCard headerConfig={SetUpERPStepConfig[SetUpERPStepEnum.PAT_FILE_CONFIGURATION]}>
          <PatFileConfiguration />
        </InputDetailsCard>
        <InputDetailsCard headerConfig={SetUpERPStepConfig[SetUpERPStepEnum.ESTABLISH_CONNECTION]}>
          <EstablishConnection />
        </InputDetailsCard>
        <InputDetailsCard headerConfig={SetUpERPStepConfig[SetUpERPStepEnum.STEPS_TO_DO]}>
          <StepsToDo />
        </InputDetailsCard>
      </Stack>
      <Stack className={Styles['action-button-container']}>
        <Button className={Styles['action-button']} onClick={proceedToEstablishConnection}>
          Proceed
        </Button>
      </Stack>
    </Stack>
  );
};

export default SetupErp;
