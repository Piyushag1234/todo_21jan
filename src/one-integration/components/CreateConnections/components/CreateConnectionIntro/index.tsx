import React from 'react';
// components
import { Button, Grid, Image, Stack, StackDirection, Text } from '@cleartax/mint';
import CertificateDetails from '../CertificateDetails';
import CreateConnectionSideBar from '../CreateConnectionSidebar';
// constants
import { CREATE_CONNECTION_IMAGE } from 'one-integration/constants/urls';
import { CreateConnectionStepEnum } from 'one-integration/components/CreateConnections/constants';
// hooks
import useCreateConnections from 'one-integration/components/CreateConnections/hooks/useCreateConnections';
// styles
import * as Styles from './CreateConnectionIntro.module.scss';

const CreateConnectionIntro: React.FC = () => {
  const {
    actions: { updateCreateConnectionStepDetails },
  } = useCreateConnections();

  const onGetStarted = (): void => {
    updateCreateConnectionStepDetails({
      stepName: CreateConnectionStepEnum.GUIDE_JOURNEY,
    });
  };

  return (
    <>
      <CreateConnectionSideBar variant='large'>
        <Stack direction={StackDirection.TopDown} className={Styles['text-box']}>
          <Text className={Styles['hand-waive']}>👋</Text>
          <Text className={Styles['title-text']}>
            Welcome to <br /> Connection Setup
          </Text>
          <Text className={Styles['subtitle-text']}>
            Commence connection setup between SAP and our platform. Explore unique SAP-specific integration features and
            a robust linkage for enhanced efficiency and compliance.
          </Text>
          <Button
            hierarchy='outlined-secondary'
            className={Styles['action-button']}
            onClick={onGetStarted}
          >{`Let's get Started!`}</Button>
        </Stack>
        <CertificateDetails />
      </CreateConnectionSideBar>
      <Grid xs={3} className={Styles['side-image-container']}>
        <Image imgSrc={CREATE_CONNECTION_IMAGE} width={496} />
      </Grid>
    </>
  );
};

export default CreateConnectionIntro;
