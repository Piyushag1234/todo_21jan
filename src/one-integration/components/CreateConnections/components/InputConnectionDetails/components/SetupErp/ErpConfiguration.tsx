import React, { useCallback, useEffect, useState } from 'react';
import get from 'lodash/get';

// components
import { Image, Label, Stack, StackDirection, useOpenApiV2 } from '@cleartax/mint';
import { PlayCircleFillIcon } from '@cleartax/icons';
import { HelpModal } from 'one-integration/components/commons/HelpModal';
import HelpModalTitle from './HelpModalTitle';
import HeaderSection from './HeaderSection';

// states
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';

// services
import { PublicErpContentControllerApi } from 'one-integration/clients/one-integration-api-client';
import { PublicErpContentControllerService } from 'one-integration/services/OneIntegrationService';
import { getErpContent } from 'one-integration/clients/api-wrapper';

// constants
import { ERP_CONFIGURATION_HELP_IMAGE } from 'one-integration/constants/urls';
import { ErpConfigurationBulletPoints } from './constants';
import { CreateConnectionActionName } from 'one-integration/components/CreateConnections/states/actions';

// types
import { ErpSubType, ErpType, GetErpContentRequestProps } from 'one-integration/clients/api-wrapper/types';

// styles
import * as Styles from './SetupErp.module.scss';

const ErpConfiguration: React.FC = () => {
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const {
    createConnectionState: { erpContent, createdERPConnectionDetails },
    dispatchCreateConnectionState,
  } = useCreateConnectionsContext();
  const workspaceId = sessionStorage.getItem('workspaceId') || '';

  const onSuccessfulGetErpContent = useCallback(
    (response: any) => {
      dispatchCreateConnectionState({
        type: CreateConnectionActionName.UPDATE_ERP_CONTENT,
        erpContent: get(response, 'result.content', {}),
      });
    },
    [dispatchCreateConnectionState],
  );

  const onFailedGetErpContent = () => {
    console.log('error');
  };

  const { callOpenApi: getErpContentApi } = useOpenApiV2<
    PublicErpContentControllerApi,
    string,
    GetErpContentRequestProps
  >(PublicErpContentControllerService, getErpContent, onSuccessfulGetErpContent, onFailedGetErpContent);

  const handleCloseHelpModal = () => {
    setIsHelpModalOpen(false);
  };

  const openHelpModal = () => {
    setIsHelpModalOpen(true);
  };

  useEffect(() => {
    const erpType = get(createdERPConnectionDetails, 'erpType', '') as ErpType;
    const erpSubType = get(createdERPConnectionDetails, 'erpSubType', '') as ErpSubType;
    if (workspaceId && erpType && erpSubType) {
      getErpContentApi({
        xWorkspaceId: workspaceId,
        erpType,
        erpSubType,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workspaceId, createdERPConnectionDetails]);

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-content']}>
      <Stack className={Styles['card-content']} direction={StackDirection.TopDown}>
        <Label
          size='md'
          weight='semibold'
          className={Styles['gray-500-text']}
          text='Follow the undermentioned steps and update your ERP Settings'
        />
        <Label size='sm' className={Styles['gray-500-text']} text='Download the installation guide for help,' />
        <Stack className={Styles['card-description-box']}>
          <Stack direction={StackDirection.TopDown} className={Styles['text-container']}>
            {ErpConfigurationBulletPoints.map((point, index) => (
              <HeaderSection
                key={`${point.title}_${index}`}
                title={point.title}
                subTitle={point.subTitle}
                headerIcon={point.headerIcon}
                url={point.helpUrl}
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
            helpUrl={get(erpContent, 'configurationVideoUrl', '')}
            onClose={handleCloseHelpModal}
          />
        </Stack>
      </Stack>
      {/* <ShareDetailsCard
        title='ERP Configuration updated'
        subtitle='Validate completion by sharing the following detail with us '
        label='Status HTTP Response'
        onChange={onChangeErpConfigStatus}
        onShare={onShareErpConfig}
      /> */}
    </Stack>
  );
};

export default ErpConfiguration;
