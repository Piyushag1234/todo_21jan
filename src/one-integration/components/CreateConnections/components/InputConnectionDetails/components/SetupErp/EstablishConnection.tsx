import React from 'react';
// components
import { Label, Stack, StackDirection } from '@cleartax/mint';
import { NumberOneIcon } from '@cleartax/icons';
import { ClientSecreteStateProvider, CreateClientSecret, ENVS, UI } from '@cleartax/ui-repo';
// hooks
import useToastMessage from 'one-integration/hooks/useToastMessage';
// styles
import * as Styles from './SetupErp.module.scss';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';

const EstablishConnection: React.FC = () => {
  const {
    createConnectionState: {
      createdERPConnectionDetails: { erpName = '' },
    },
  } = useCreateConnectionsContext();
  const currentWorkspaceId = sessionStorage.getItem('workspaceId') || '';
  const userName = sessionStorage.getItem('username') || '';

  const { onError, onSuccess } = useToastMessage();

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-content']}>
      <Stack className={Styles['card-content']} direction={StackDirection.TopDown}>
        <Stack direction={StackDirection.TopDown} className={Styles['established-card']}>
          <Stack className={Styles['header-section']}>
            <NumberOneIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />
            <Stack direction={StackDirection.TopDown}>
              <Label
                size='sm'
                weight='semibold'
                className={Styles['gray-500-text']}
                text='Save ‘Access token’ and ‘Client id’ details'
              />
              <Label
                size='sm'
                className={Styles['gray-500-text']}
                text='Make sure you copy the details and paste it in ERP. These details are essential for security'
              />
            </Stack>
          </Stack>
          <Stack direction={StackDirection.TopDown} className={Styles['show-secret-token-card']}>
            <UI
              axiosInstance={AxiosInstance}
              baseUrl={`${window.location.origin}/api/platform/pfapi`}
              env={ENVS.development}
            >
              <ClientSecreteStateProvider
                currentWorkspaceId={currentWorkspaceId}
                userName={userName}
                onError={onError}
                onSuccess={onSuccess}
              >
                <CreateClientSecret />
              </ClientSecreteStateProvider>
            </UI>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default EstablishConnection;
