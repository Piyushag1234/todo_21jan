import React, { useState } from 'react';
import { Label, Stack, StackDirection, Image } from '@cleartax/mint';
import * as Styles from './SetupErp.module.scss';
import { PatFileConfigurationBulletPoints } from './constants';
import HeaderSection from './HeaderSection';
import { PlayCircleFillIcon } from '@cleartax/icons';
import { HelpModal } from 'one-integration/components/commons/HelpModal';
import HelpModalTitle from './HelpModalTitle';
import { ERP_CONFIGURATION_HELP_IMAGE } from 'one-integration/constants/urls';
import get from 'lodash/get';
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';

const PatFileConfiguration: React.FC = () => {
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const {
    createConnectionState: { erpContent },
  } = useCreateConnectionsContext();

  const openHelpModal = () => {
    setIsHelpModalOpen(true);
  };

  const handleCloseHelpModal = () => {
    setIsHelpModalOpen(false);
  };

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-content']}>
      <Stack className={Styles['card-content']} direction={StackDirection.TopDown}>
        <Label
          size='md'
          weight='semibold'
          className={Styles['gray-500-text']}
          text='Follow the undermentioned steps and configure PAT file'
        />
        <span>
          <Label size='sm' className={Styles['gray-500-text']} text='Download the installation guide for help, ' />
          <Label size='sm' className={Styles['black-700-text']} text='here' />
        </span>
        <Stack className={Styles['card-description-box']}>
          <Stack direction={StackDirection.TopDown} className={Styles['text-container']}>
            {PatFileConfigurationBulletPoints.map((point, index) => (
              <HeaderSection
                key={`${point.title}_${index}`}
                title={point.title}
                subTitle={point.subTitle}
                headerIcon={point.headerIcon}
                url='some_url'
              />
            ))}
          </Stack>
          <Stack className={Styles['video-preview-container']} onClick={openHelpModal}>
            <Image imgSrc={ERP_CONFIGURATION_HELP_IMAGE} className={Styles['img-container']} />
            <PlayCircleFillIcon className={Styles['play-icon']} />
          </Stack>
          <HelpModal
            isOpen={isHelpModalOpen}
            title={<HelpModalTitle text='Steps to do on your ERP' />}
            helpUrl={get(erpContent, 'patFileInstallationUrl', '')}
            onClose={handleCloseHelpModal}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PatFileConfiguration;
