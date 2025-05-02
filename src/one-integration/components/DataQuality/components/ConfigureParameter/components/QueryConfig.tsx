import React, { useCallback, useEffect, useMemo, useState } from 'react';
import get from 'lodash/get';

// components
import { CloudArrowUpIcon, SunDimFillIcon, SunIcon } from '@cleartax/icons';
import { Stack, StackDirection, Toggle, useOpenApiV2 } from '@cleartax/mint';
import { Button } from '@cleartax/mtsg-ui';
import CollapsibleCard from 'one-integration/components/commons/CollapsibleCard';
import CodeBlock from 'one-integration/components/editor/CodeBlock';

// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';

// services
import { PublicErpQueryConfigControllerApi } from 'one-integration/clients/one-integration-api-client';
import { PublicErpQueryConfigControllerService } from 'one-integration/services/OneIntegrationService';
import { getERPQueryConfig, updateERPQueryConfig } from 'one-integration/clients/api-wrapper';

// constants
import { EditorTheme } from 'one-integration/components/editor/constants';

// types
import { GetERPQueryConfigProps, UpdateERPQueryConfigProps } from 'one-integration/clients/api-wrapper/types';

// styles
import * as Styles from '../ConfigureParameter.module.scss';

const QueryConfig: React.FC = () => {
  const { xWorkspaceId, xErpInstanceId, onError, onSuccess } = useDataQualityContext();
  const [queryConfig, setQueryConfig] = useState('');
  const [isDarkEditorTheme, setDarkEditorTheme] = useState(false);
  const [updateInProgress, setUpdateInProgress] = useState(false);

  const editorTheme = useMemo(() => (isDarkEditorTheme ? EditorTheme.DARK : EditorTheme.LIGHT), [isDarkEditorTheme]);

  const onSuccessfulFetchQueryConfig = useCallback(
    (res: any) => {
      try {
        const queryConfigString = JSON.stringify(get(res, 'result.config', {}), null, 2);
        setQueryConfig(queryConfigString);
      } catch (error) {
        onError('Failed to parse query config');
      }
    },
    [onError],
  );

  const onFailedFetchQueryConfig = () => {
    onError('Failed to fetch query config');
  };

  const { callOpenApi: getERPQueryConfigApi } = useOpenApiV2<
    PublicErpQueryConfigControllerApi,
    string,
    GetERPQueryConfigProps
  >(PublicErpQueryConfigControllerService, getERPQueryConfig, onSuccessfulFetchQueryConfig, onFailedFetchQueryConfig);

  const onSuccessfulUpdateQueryConfig = () => {
    setUpdateInProgress(false);
    onSuccess('Query Config Updated Successfully');
  };
  const onFailedUpdateQueryConfig = () => {
    setUpdateInProgress(false);
    onError('Failed to update query config');
  };
  const { callOpenApi: updateERPQueryConfigApi } = useOpenApiV2<
    PublicErpQueryConfigControllerApi,
    string,
    UpdateERPQueryConfigProps
  >(
    PublicErpQueryConfigControllerService,
    updateERPQueryConfig,
    onSuccessfulUpdateQueryConfig,
    onFailedUpdateQueryConfig,
  );

  const toggleEditorTheme = () => {
    setDarkEditorTheme(!isDarkEditorTheme);
  };

  const onCodeChange = (value?: string) => {
    if (!!value) {
      setQueryConfig(value);
    }
  };

  const onClickUpdate = useCallback(() => {
    try {
      const parsedQueryConfig = JSON.parse(queryConfig);
      setUpdateInProgress(true);
      updateERPQueryConfigApi({
        xWorkspaceId,
        xErpInstanceId,
        data: {
          erpConfigSchema: parsedQueryConfig,
        },
      });
    } catch (e) {
      onError('Invalid JSON format');
    }
  }, [queryConfig, updateERPQueryConfigApi, xWorkspaceId, xErpInstanceId, onError]);

  useEffect(() => {
    if (xErpInstanceId && xWorkspaceId) {
      getERPQueryConfigApi({
        xWorkspaceId,
        xErpInstanceId,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [xErpInstanceId, xWorkspaceId]);

  return (
    <CollapsibleCard
      defaultOpen
      isCollapsible={false}
      headerConfig={{
        title: 'Query Configuration',
        subtitle:
          'Manage your ERP Query Configuration in JSON format here, ensuring changes are valid to prevent errors.',
        iconStart: <CloudArrowUpIcon />,
        iconEnd: (
          <Button
            variant='outlined'
            onClick={onClickUpdate}
            loading={updateInProgress}
            disabled={updateInProgress}
            className={Styles['download-dq-btn']}
          >
            Update
          </Button>
        ),
      }}
    >
      <Stack direction={StackDirection.TopDown} className={Styles['dq-report']}>
        <Stack className={Styles['editor-container']}>
          <SunIcon width='1.25rem' height='1.25rem' />
          <Toggle checked={isDarkEditorTheme} onChange={toggleEditorTheme} className={Styles['theme-toggle']} />
          <SunDimFillIcon width='1.25rem' height='1.25rem' />
        </Stack>
        <CodeBlock
          language='json'
          code={queryConfig}
          theme={editorTheme}
          className={Styles['dq-editor']}
          onCodeChange={onCodeChange}
        />
      </Stack>
    </CollapsibleCard>
  );
};

export default QueryConfig;
