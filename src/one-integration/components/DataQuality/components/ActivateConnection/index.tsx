import React from 'react';

// components
import { Button, Label, PageLayoutHeaders, Stack, StackDirection, Text } from '@cleartax/mint';
import { GreenCheckCircleIcon } from '@cleartax/icons';

// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';

// constants
import { ActivateConnectionHeaderProps } from './constants';
import { MANAGE_SETTING_TYPE } from 'one-integration/components/ConnectionSettings/components/ConnectionSettingSideBar/constants';

// styles
import * as Styles from './ActivateConnection.module.scss';

const ActivateConnection: React.FC = () => {
  const { historyPushCb } = useDataQualityContext();

  const proceedToDataLogs = () => {
    historyPushCb({
      path: '/one-integration/connections',
      query: { settingType: MANAGE_SETTING_TYPE.DATA_LOGS },
    });
  };

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
      <PageLayoutHeaders headerProps={ActivateConnectionHeaderProps} />
      <Stack direction={StackDirection.TopDown} className={Styles['form-box']}>
        <Stack direction={StackDirection.TopDown} className={Styles['full-page-loader']}>
          <GreenCheckCircleIcon width='4rem' height='4rem' />
          <Text className={Styles['loading-text']}>Connection Activated</Text>
          <Label size='md' text='Leading you to integrations settings' className={Styles['sub-text']} />
          <Button text='Go to Integrations' onClick={proceedToDataLogs} />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ActivateConnection;
