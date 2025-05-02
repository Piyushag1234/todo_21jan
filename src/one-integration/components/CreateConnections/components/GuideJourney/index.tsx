import React from 'react';
// components
import CreateConnectionSideBar from '../CreateConnectionSidebar';
import { Avatar, Button, PageLayoutHeaders, Stack, StackDirection, Text } from '@cleartax/mint';
import CertificateDetails from '../CertificateDetails';
import { StepNav } from '@cleartax/mtsg-ui';
import { ArrowRightIcon, NumberOneIcon, NumberThreeIcon, NumberTwoIcon } from '@cleartax/icons';
import FooterCard from './FooterCard';
// hooks
import useCreateConnections from 'one-integration/components/CreateConnections/hooks/useCreateConnections';
// constants
import { CreateConnectionStepEnum } from 'one-integration/components/CreateConnections/constants';
import { READ_DOCS, READ_DOCUMENTATION_IMAGE, REQUIRED_ASSISTANCE_IMAGE } from 'one-integration/constants/urls';
import { GuideJourneyHeaderProps } from './constants';
// styles
import * as Styles from './GuideJourney.module.scss';
import { dispatchKeBoardEvent } from 'one-integration/components/CreateConnections/utils';

const GuideJourney: React.FC = () => {
  const {
    actions: { updateCreateConnectionStepDetails },
  } = useCreateConnections();
  const openDocumentation = (): void => {
    open(READ_DOCS.CREATE_CONNECTION, '_blank');
  };

  const onClickSupport = (): void => {
    // TODO: open support page
    dispatchKeBoardEvent(81);
  };

  const handleStartFilling = () => {
    updateCreateConnectionStepDetails({
      stepName: CreateConnectionStepEnum.INPUT_DETAILS,
    });
  };

  return (
    <>
      <CreateConnectionSideBar>
        <Stack direction={StackDirection.TopDown} className={Styles['text-box']}>
          <Text className={Styles['hand-waive']}>👋</Text>
          <Text className={Styles['title-text']}>
            Welcome to <br /> Connection Setup
          </Text>
        </Stack>
        <CertificateDetails inShort />
      </CreateConnectionSideBar>
      <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
        <PageLayoutHeaders headerProps={GuideJourneyHeaderProps} />
        <Stack direction={StackDirection.TopDown} className={Styles['form-box']}>
          <Stack direction={StackDirection.TopDown} className={Styles['form-card']}>
            <Text className={Styles['form-card-title']}>3-STEP GUIDE</Text>
            <Stack direction={StackDirection.TopDown}>
              <Stack className={Styles['input-step-nav']}>
                <StepNav
                  label='Input Connection Details'
                  description={<Text className={Styles['subtitle-text']}>Provide erp and environment information</Text>}
                  customStepIcon={
                    <Avatar className={Styles['step-icon']}>
                      <NumberOneIcon className={Styles['step-icon-text']} />
                    </Avatar>
                  }
                  name={`input-connection-details`}
                  className={Styles['step-nav']}
                />
                <Button iconRight={<ArrowRightIcon />} onClick={handleStartFilling}>
                  Start Filling Details
                </Button>
              </Stack>
              <div className={Styles['divider-line']} />
              <StepNav
                label='Set-up ERP with PAT Installation'
                description={
                  <Text className={Styles['subtitle-text']}>Fix settings and install necessary integration files</Text>
                }
                customStepIcon={
                  <Avatar className={Styles['step-icon']}>
                    <NumberTwoIcon className={Styles['step-icon-text']} />
                  </Avatar>
                }
                name={`set-up-erp-with-pat-installation`}
                className={Styles['step-nav']}
              />
              <div className={Styles['divider-line']} />
              <StepNav
                label='Validate Connection'
                description={<Text className={Styles['subtitle-text']}>Verify your setup with a quick ERP ping</Text>}
                customStepIcon={
                  <Avatar className={Styles['step-icon']}>
                    <NumberThreeIcon className={Styles['step-icon-text']} />
                  </Avatar>
                }
                name={`validate-connection`}
                className={Styles['step-nav']}
              />
            </Stack>
          </Stack>
          <Stack className={Styles['form-footer-container']}>
            <FooterCard
              label='Read Documentation'
              description='Discover tutorials related to connection establishment'
              imgSrc={READ_DOCUMENTATION_IMAGE}
              actionText='Check guide'
              actionCallback={openDocumentation}
            />
            <FooterCard
              label='Require Assistance?'
              description='Reach out to CSM support.'
              imgSrc={REQUIRED_ASSISTANCE_IMAGE}
              actionText='Contact Us'
              actionCallback={onClickSupport}
            />
          </Stack>
        </Stack>
      </Stack>
    </>
  );
};

export default GuideJourney;
