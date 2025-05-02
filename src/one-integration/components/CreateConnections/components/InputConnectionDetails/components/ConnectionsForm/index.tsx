import React, { useCallback, useEffect, useMemo, useState } from 'react';
import set from 'lodash/set';
import get from 'lodash/get';
// components
import { Checkbox, Grid, If, PageLayoutHeaders, Stack, StackDirection, Unless, useOpenApiV2 } from '@cleartax/mint';
import { useEditFormBuilderContext, Button as ButtonV1, EDIT_FORM_BUILDER_ACTION } from '@cleartax/mtsg-ui';
import CollapsibleCard from 'one-integration/components/commons/CollapsibleCard';
import CustomFormBuilder from 'one-integration/components/commons/CustomFormBuilder';
// constants
import {
  CONNECTIONS_DEV_FORM_FIELDS,
  CONNECTIONS_QA_FORM_FIELDS,
  ConnectionFormHeaderProps,
  ConnectionFormStepConfig,
  ConnectionFormStepEnum,
  devAdditionalFieldsConfig,
  devMiddlewaresConfig,
  getDevConnectionFieldsConfig,
  getQaConnectionFieldsConfig,
  getMandatoryConnectionFieldsConfig,
  mandatoryFieldNames,
  qaAdditionalFieldsConfig,
  qaMiddlewaresConfig,
} from './contants';
// hooks
import { useQuery } from 'one-integration/hooks/useQuery';
import { useToast } from 'enterprise-shell-remote/ToastService';
// services
import { PublicErpControllerService } from 'one-integration/services/OneIntegrationService';
import { createErpConnections, updateErpConnections } from 'one-integration/clients/api-wrapper';
import { PublicErpConnectionControllerApi } from 'one-integration/clients/one-integration-api-client';
import { CreateErpConnectionProps } from 'one-integration/clients/api-wrapper/types';
// styles
import * as Styles from '../../InputConnectionDetails.module.scss';
import { getErrorToastConfig, getSuccessToastConfig } from 'one-integration/utils/toast/toastConfig';
import { useHistory } from 'react-router-dom';
import { InputConnectionStepEnum } from '../InputConnectionSteps';
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';
import { CreateConnectionActionName } from 'one-integration/components/CreateConnections/states/actions';

const ConnectionsForm: React.FC = () => {
  const {
    createConnectionState: { defaultInputConnectionFormState: defaultFieldValues },
    dispatchCreateConnectionState,
  } = useCreateConnectionsContext();
  const {
    state: { editedFieldMap = {} },
    actions: { formDispatch },
  } = useEditFormBuilderContext();

  const { query, newQuery } = useQuery();
  const history = useHistory();

  const workspaceId = sessionStorage.getItem('workspaceId') || (get(query, 'workspaceId', '') as string);
  const xErpInstanceId = get(query, 'erpInstanceId', '') as string;
  const isUpdateMode = !!xErpInstanceId;

  const [isQASameAsDev, setIsQASameAsDev] = useState(true);
  const [devAdditionalFields, setDevAdditionalFields] = useState({
    isAdditionalFieldsOpen: false,
    isMiddlewaresOpen: true,
  });
  const [qaAdditionalFields, setQaAdditionalFields] = useState({
    isAdditionalFieldsOpen: false,
    isMiddlewaresOpen: true,
  });

  const { Toast } = useToast();

  const onSuccess = useCallback(
    (msg: string) => {
      Toast.add(getSuccessToastConfig(msg));
    },
    [Toast],
  );

  const onError = useCallback(
    (msg: string) => {
      Toast.add(getErrorToastConfig(msg));
    },
    [Toast],
  );

  const onSuccessfulCreateErpConnection = useCallback(
    (response: any) => {
      onSuccess(isUpdateMode ? 'Connection updated successfully' : 'Connection created successfully');
      dispatchCreateConnectionState({
        type: CreateConnectionActionName.UPDATE_CREATED_ERP_CONNECTION_DETAILS,
        createdERPConnectionDetails: get(response, 'result', {}),
      });
      history.push({
        search: newQuery({
          step: `${InputConnectionStepEnum.SETUP_ERP}`,
          erpInstanceId: get(response, 'result.erpInstanceId', ''),
        }),
      });
    },
    [dispatchCreateConnectionState, history, isUpdateMode, newQuery, onSuccess],
  );

  const onErrorCreateErpConnection = () => {
    onError('Failed to create connection');
  };

  const { callOpenApi: createConnection, loading: isCreateConnectionInProgress } = useOpenApiV2<
    PublicErpConnectionControllerApi,
    string,
    CreateErpConnectionProps
  >(PublicErpControllerService, createErpConnections, onSuccessfulCreateErpConnection, onErrorCreateErpConnection);

  const { callOpenApi: updateErpConnectionsApi } = useOpenApiV2<
    PublicErpConnectionControllerApi,
    string,
    CreateErpConnectionProps
  >(PublicErpControllerService, updateErpConnections, onSuccessfulCreateErpConnection, onErrorCreateErpConnection);

  const onSave = () => {
    const uploadData = {
      erpType: 'SAP',
    };
    Object.entries(editedFieldMap).forEach(([key, value]) => {
      if (key !== 'error') {
        set(uploadData, key, value);
      }
    });
    if (isQASameAsDev) {
      set(
        uploadData,
        'connectionDetails.qualityConnectionDetails',
        get(uploadData, 'connectionDetails.devConnectionDetails'),
      );
    }

    if (isUpdateMode) {
      updateErpConnectionsApi({
        xWorkspaceId: workspaceId,
        xErpInstanceId,
        data: uploadData,
      });
      return;
    }

    createConnection({
      xWorkspaceId: workspaceId,
      data: uploadData,
    });
  };

  const onChangeQASameAsDev = () => {
    setIsQASameAsDev((prev) => !prev);
  };

  const onChangeDevAdditionalFields = () => {
    setDevAdditionalFields((prev) => {
      return { ...prev, isAdditionalFieldsOpen: !prev.isAdditionalFieldsOpen };
    });
  };

  const onChangeQaAdditionalFields = () => {
    setQaAdditionalFields((prev) => {
      return { ...prev, isAdditionalFieldsOpen: !prev.isAdditionalFieldsOpen };
    });
  };

  const onChangeDevMiddlewareFields = () => {
    setDevAdditionalFields((prev) => {
      return { ...prev, isMiddlewaresOpen: !prev.isMiddlewaresOpen };
    });
  };

  const onChangeQaMiddlewareFields = () => {
    setQaAdditionalFields((prev) => {
      return { ...prev, isMiddlewaresOpen: !prev.isMiddlewaresOpen };
    });
  };

  const { devConnectionFieldsConfig, qaConnectionFieldsConfig } = useMemo(() => {
    const vpnDevSoftwareName = editedFieldMap[CONNECTIONS_DEV_FORM_FIELDS.VPN_NAME] || '';
    const vpnQaSoftwareName = editedFieldMap[CONNECTIONS_QA_FORM_FIELDS.VPN_NAME] || '';
    return {
      devConnectionFieldsConfig: getDevConnectionFieldsConfig({ vpnName: vpnDevSoftwareName }),
      qaConnectionFieldsConfig: getQaConnectionFieldsConfig({ vpnName: vpnQaSoftwareName }),
    };
  }, [editedFieldMap]);

  const disableSaveButton = useMemo(() => {
    const isMandatoryFieldsFilled = mandatoryFieldNames.every((field) => {
      return !!editedFieldMap[field] && !get(editedFieldMap, `error.${field}`);
    });
    return !isMandatoryFieldsFilled;
  }, [editedFieldMap]);

  useEffect(() => {
    if (isUpdateMode) {
      formDispatch({
        type: EDIT_FORM_BUILDER_ACTION.UPDATE_EDITED_FIELD_DATA,
        value: {
          editedFormFields: Object.fromEntries(
            get(defaultFieldValues, 'fieldData', [])
              .map((item) => [item.id, item.value])
              .filter((item) => item[1]),
          ),
        },
      });
    }
  }, [defaultFieldValues, formDispatch, isUpdateMode]);

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
      <PageLayoutHeaders headerProps={ConnectionFormHeaderProps} />
      <Stack direction={StackDirection.TopDown} className={Styles['form-box']}>
        <CollapsibleCard
          defaultOpen
          isCollapsible={false}
          headerConfig={ConnectionFormStepConfig[ConnectionFormStepEnum.MANDATORY_FIELDS]}
        >
          <Grid container className={Styles['content-custom-form']}>
            <Grid xs={12} md={8} lg={8}>
              <CustomFormBuilder
                config={getMandatoryConnectionFieldsConfig({ isUpdateMode })}
                formData={defaultFieldValues}
                noSectionDivider
              />
            </Grid>
          </Grid>
        </CollapsibleCard>
        <CollapsibleCard headerConfig={ConnectionFormStepConfig[ConnectionFormStepEnum.DEV_FIELDS]} dashedBorder>
          <Grid container className={Styles['content-custom-form']}>
            <Grid xs={12} md={8} lg={8}>
              <CustomFormBuilder formData={defaultFieldValues} config={devConnectionFieldsConfig} />
              <Stack className={Styles['empty-card']}>
                <Checkbox
                  label={'Additional details required'}
                  checked={devAdditionalFields.isAdditionalFieldsOpen}
                  onChange={onChangeDevAdditionalFields}
                />
              </Stack>
              <If condition={devAdditionalFields.isAdditionalFieldsOpen}>
                <CustomFormBuilder formData={defaultFieldValues} config={devAdditionalFieldsConfig} />
              </If>
              <Stack className={Styles['empty-card']}>
                <Checkbox
                  label={'Middleware credentials required'}
                  checked={devAdditionalFields.isMiddlewaresOpen}
                  onChange={onChangeDevMiddlewareFields}
                />
              </Stack>
              <If condition={devAdditionalFields.isMiddlewaresOpen}>
                <CustomFormBuilder formData={defaultFieldValues} config={devMiddlewaresConfig} />
              </If>
            </Grid>
          </Grid>
        </CollapsibleCard>
        <CollapsibleCard headerConfig={ConnectionFormStepConfig[ConnectionFormStepEnum.QA_FIELDS]} dashedBorder>
          <Stack className={Styles['empty-card']}>
            <Checkbox
              label={'Details same as Dev Environment'}
              checked={isQASameAsDev}
              onChange={onChangeQASameAsDev}
            />
          </Stack>
          <Unless condition={isQASameAsDev}>
            <Grid container className={Styles['content-custom-form']}>
              <Grid xs={12} md={8} lg={8}>
                <CustomFormBuilder formData={defaultFieldValues} config={qaConnectionFieldsConfig} />
                <Stack className={Styles['empty-card']}>
                  <Checkbox
                    label={'Additional details required'}
                    checked={qaAdditionalFields.isAdditionalFieldsOpen}
                    onChange={onChangeQaAdditionalFields}
                  />
                </Stack>
                <If condition={qaAdditionalFields.isAdditionalFieldsOpen}>
                  <CustomFormBuilder formData={defaultFieldValues} config={qaAdditionalFieldsConfig} />
                </If>
                <Stack className={Styles['empty-card']}>
                  <Checkbox
                    label={'Middleware credentials required'}
                    checked={qaAdditionalFields.isMiddlewaresOpen}
                    onChange={onChangeQaMiddlewareFields}
                  />
                </Stack>
                <If condition={qaAdditionalFields.isMiddlewaresOpen}>
                  <CustomFormBuilder formData={defaultFieldValues} config={qaMiddlewaresConfig} />
                </If>
              </Grid>
            </Grid>
          </Unless>
        </CollapsibleCard>
      </Stack>
      <Stack className={Styles['action-button-container']}>
        <ButtonV1
          variant='primary'
          className={Styles['action-button']}
          onClick={onSave}
          loading={isCreateConnectionInProgress}
          disabled={disableSaveButton || isCreateConnectionInProgress}
        >
          Save and Proceed
        </ButtonV1>
      </Stack>
    </Stack>
  );
};

export default ConnectionsForm;
