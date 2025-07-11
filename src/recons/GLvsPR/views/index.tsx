import get from 'lodash/get';
import React, { useCallback, useMemo, useState, useEffect, lazy, Suspense } from 'react';

// components
import { Button, FullPageLoader, If, TabPane, Tabs, Text, Unless } from '@cleartax/mint';
import GLReconConfigMissing from '@/recons/components/GLReconConfigMissing';

// styles
import * as Styles from '../../GlStreamStyles/Recon.module.scss';
import * as DocumentStyles from '../../GlStreamStyles/ViewStyles/Document.module.scss';
import * as SummaryStyles from '../../GlStreamStyles/ViewStyles/Summary.module.scss';

// icons
import {
  ArrowLeftSLabelIcon,
  FileDownload02XtraSmallBodytextIcon,
  RefreshCcw05LBodytextIcon,
} from '@cleartax/ct-icons';

// utils
import { useLocationQuery } from '@cleartax/ui-repo';
import {
  DocumentViewModal,
  getCustomRenderer,
  LastRunReconTime,
  PreSelectedFilter,
  ReconLoader,
  ReconProps,
  useQueryManager,
  useReconViewsProps,
  ReconRequestDtoMatchTypeEnum,
  useGenerateRlsTokenWrapper,
} from '@cleartax/clear-recon-ui-core';
const ReconStatusDefinition = lazy(() => import('ct-recon-framework-remote/ReconStatusDefinition'));

import {
  getDocumentViewModalProps,
  GL_VS_PR_RECON_DOWNLOAD_CONFIG,
  GLvsPRFilterText,
  GlVsPrReconStatusList,
} from '../../config/GLvsPR';
import { GLvsPRCustomRenderer, GLvsPRReconViewsColumns } from './custom-renderer';
import { DataViewerCustomAction, DataViewerProps } from '@/recons/data-viewer/types';
import { getDataViewPreFilters } from '@/recons/data-viewer/utils';
import { DataViewer } from '@/recons/data-viewer';
import { renderFilters } from '@/recons/config/utils/renderFilterUtil';

// feature flags
import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { isFeatureAllowed } from 'enterprise-shell-remote/FeatureFlagUtil';
import { GL_STREAM_CONFIG_SETTINGS_ENABLED, useIsFeatureFlagEnabled } from '@/utils/featureFlags';
import { FEATURE_FLAGS } from 'shared/constants/featureFlags';
import { useTrackGLReconEvent } from '@/recons/funnelMetrics/useTrackGLReconEvent';
import { EventPrimaryDetailsFieldName, GLReconEventNames } from '@/recons/funnelMetrics/eventNames';
import { FilterConfigDataTypeEnum } from '@/clients/data-browser-api';
import { createGenerateRlsTokenWrapperInput } from '@/recons/constants';
import { LightningFillIcon } from '@cleartax/icons';

// store
import useShellStore from '@/components/Shell/store';

export const Views: React.FC<ReconProps & { reconViewsConfigs: useReconViewsProps }> = React.memo(
  ({ reconViewsConfigs, ...props }) => {
    const [openTotalDoc, setOpenTotalDoc] = useState<unknown>();
    const [documentData, setDocumentData] = useState<unknown>();
    const [tabIndex, setTabIndex] = useState<number>(0);
    const { route, query } = useQueryManager();
    const { reconSettingsData, isReconSettingsDataLoading, isReconSettingsConfigLoading } = useShellStore();
    const isGLStreamConfigSettingsEnabled = useIsFeatureFlagEnabled(GL_STREAM_CONFIG_SETTINGS_ENABLED);

    const {
      featureFlagsState: { featureFlags },
    } = useFeatureFlagsState();
    const isPurchaseTrinoEnabled = !!isFeatureAllowed(featureFlags, FEATURE_FLAGS.GL_PURCHASE_TRINO_ENABLED);

    const { taskId: currentMatchingTaskId = '', ownerId } = useMemo(
      () => reconViewsConfigs?.getCurrentMatchingResponse()?.payload || {},
      [reconViewsConfigs],
    );

    const reconType = get(query, 'reconType', ReconRequestDtoMatchTypeEnum.IndGlVsPr);

    const {
      query: { section },
    } = useLocationQuery();

    const trackGLReconEvent = useTrackGLReconEvent({
      reconType: reconType as string,
      reconId: currentMatchingTaskId,
    });

    const { params, axiosInstance, options } = createGenerateRlsTokenWrapperInput(
      FilterConfigDataTypeEnum.GlVsPrMatching,
      currentMatchingTaskId,
      props.orgId,
      props.axiosInstance,
    );

    const rlsData = useGenerateRlsTokenWrapper(params, axiosInstance, options);

    // Rerun recon action in the data browser
    const RerunReconDataBrowserAction = useMemo(() => {
      return [
        {
          heading: '',
          separator: true,
          actions: [
            {
              icon: <RefreshCcw05LBodytextIcon />,
              label: 'Run Recon Again',
              id: 'testId',
              onActionClick: (id: string, toggleDropdown: () => void) => {
                reconViewsConfigs?.toggleDrawer && reconViewsConfigs?.toggleDrawer();
                trackGLReconEvent(GLReconEventNames.gl_recon_summary_action_run_recon, {});
                toggleDropdown && toggleDropdown();
              },
            },
          ],
        },
      ] as DataViewerCustomAction[];
    }, [reconViewsConfigs, trackGLReconEvent]);

    const CustomTableActions = useMemo(() => {
      return [
        {
          heading: '',
          separator: true,
          actions: [
            // Download Ingestion Error Report action in the data browser
            {
              icon: <FileDownload02XtraSmallBodytextIcon />,
              label: 'Error Report',
              id: 'error-report',
              onActionClick: (id: string, toggleDropdown: () => void) => {
                trackGLReconEvent(GLReconEventNames.gl_recon_ingestion_error_report_download, {});
                toggleDropdown && toggleDropdown();
              },
            },
          ],
        },
      ] as DataViewerCustomAction[];
    }, [trackGLReconEvent]);

    const handleSummaryCellClick = useCallback(
      (info: unknown, isAction?: boolean, isCell?: boolean) => {
        const matchingStatusCellValue = get(info, 'row.original.matching_status');
        const parentKey = get(info, 'row.original._parent');
        if (isAction) {
          const reconType = get(query, 'reconType', ReconRequestDtoMatchTypeEnum.IndGlVsPr);
          const actionFilter = !!parentKey
            ? `&matching_status=${parentKey}&sub_bucket=${matchingStatusCellValue}`
            : `&matching_status=${matchingStatusCellValue}`;

          route({
            newpathname: `${props.homeRoute}/reconciliation`,
            query: `reconType=${reconType}&section=${'document'}${actionFilter}`,
          });

          trackGLReconEvent(GLReconEventNames.gl_recon_summary_table_cell_click, {
            primaryDetailsFieldName: EventPrimaryDetailsFieldName.view_action_matching_status,
            primaryDetailsFieldValue: matchingStatusCellValue,
            eventDetails: JSON.stringify(get(info, 'row.original') ?? {}),
          });
        }

        if (isCell) {
          const columnId = get(info, 'column.id');
          // const isTotal = matchingStatusCellValue === 'Total';
          // const totalCellPRorGL = columnId === 'no_of_docs_gl' || columnId === 'no_of_docs_pr';
          // if (isTotal && totalCellPRorGL) {
          //   setOpenTotalDoc(info); //TODO: enable once the modal is ready
          // }
          // if (columnId === 'no_of_docs_gl') setTabIndex(1);
          // if (columnId === 'no_of_docs_pr') setTabIndex(0);

          trackGLReconEvent(GLReconEventNames.gl_recon_summary_table_cell_click, {
            primaryDetailsFieldName: EventPrimaryDetailsFieldName.total_row_column_id,
            primaryDetailsFieldValue: columnId,
            eventDetails: JSON.stringify(get(info, 'row.original') ?? {}),
          });
        }
      },
      [props.homeRoute, query, route, trackGLReconEvent],
    );

    const handleDocCellClick = useCallback(
      (info: any) => {
        if (get(info, 'getValue')() === null) return;
        const columnId = get(info, 'column.id');
        if (columnId === 'document_number_GL' || columnId === 'document_number_PR') {
          setDocumentData(get(info, 'row.original')); // TODO: enable once the modal is ready
        }
        if (columnId === 'document_number_GL') setTabIndex(1);
        if (columnId === 'document_number_PR') setTabIndex(0);

        trackGLReconEvent(GLReconEventNames.gl_recon_document_table_cell_click, {
          primaryDetailsFieldName: EventPrimaryDetailsFieldName.column_id,
          primaryDetailsFieldValue: columnId,
          eventDetails: JSON.stringify(get(info, 'row.original') ?? {}),
        });
      },
      [trackGLReconEvent],
    );

    const handleCloseTotalDoc = useCallback(() => {
      setOpenTotalDoc(undefined);
    }, []);

    const handleCloseDocData = useCallback(() => {
      setDocumentData(undefined);
    }, []);

    // Get default section and props for each section from the view configurations
    const { sectionProps, onSectionChange, defaultSection } = reconViewsConfigs.getReconViewConfig();

    useEffect(() => {
      trackGLReconEvent(
        section === 'summary'
          ? GLReconEventNames.gl_recon_summary_view_selected
          : GLReconEventNames.gl_recon_document_view_selected,
        {},
      );
    }, [onSectionChange, section, trackGLReconEvent]);

    // Combine the recon view configurations with other passed props
    const combinedProps = useMemo(() => ({ ...reconViewsConfigs, ...props }), [props, reconViewsConfigs]);
    const customReconTimeComponent = useMemo(
      () =>
        reconViewsConfigs.getCreatedAtTime() ? (
          <LastRunReconTime preText='Generated on' createdAtTime={reconViewsConfigs.getCreatedAtTime()} />
        ) : null,
      [reconViewsConfigs],
    );

    // Memoized parameters to pass to the summary section component
    const customSummaryProps = useMemo(
      () => ({
        customTimeComponent: customReconTimeComponent,
        tableClassName: SummaryStyles['summary-table'],
        downloadConfig: GL_VS_PR_RECON_DOWNLOAD_CONFIG,
        tableVariant: 'BASE',
        tableConfig: {
          actionConfig: {
            customTableActions: RerunReconDataBrowserAction,
            tableActions: {
              showPivotAction: false,
              showAggregateAction: false,
              showReorderColumnAction: false,
              showSortAction: false,
            },
          },
          showFilters: false,
          customRenderers: getCustomRenderer(
            GLvsPRCustomRenderer.summary,
            GLvsPRReconViewsColumns.summary,
            handleSummaryCellClick,
          ),
        },
      }),
      [RerunReconDataBrowserAction, customReconTimeComponent, handleSummaryCellClick],
    );

    // Memoized parameters to pass to the document section component
    const customDocumentViewProps = useMemo(
      () => ({
        customTimeComponent: customReconTimeComponent,
        tableClassName: DocumentStyles['document-view-container'],
        downloadConfig: GL_VS_PR_RECON_DOWNLOAD_CONFIG,
        tableConfig: {
          actionConfig: {
            customTableActions: CustomTableActions,
          },
          customRenderers: getCustomRenderer(
            GLvsPRCustomRenderer.document,
            GLvsPRReconViewsColumns.document,
            handleDocCellClick,
          ),
        },
        preFilter: getDataViewPreFilters([
          {
            key: 'matching_status',
            type: 'STRING',
            op: 'EQ',
            value: query?.matching_status as string,
            logicalOp: 'AND',
          },
          { key: 'sub_bucket', type: 'STRING', op: 'EQ', value: query?.sub_bucket as string, logicalOp: 'AND' },
        ]),
      }),
      [CustomTableActions, customReconTimeComponent, handleDocCellClick, query?.matching_status, query?.sub_bucket],
    );

    const getDataViewerCustomProps = (section: string) => {
      switch (section) {
        case 'summary':
          return customSummaryProps;
        case 'document':
        case 'document_gl_view':
          return customDocumentViewProps;
        default:
          return customSummaryProps;
      }
    };

    const typedSection = section as string | string[] | undefined;
    const typedReconType = props.reconType;

    const documentViewModalProps = useMemo(() => {
      const props = getDocumentViewModalProps({
        typedSection,
        openTotalDoc,
        documentData,
        handleCloseTotalDoc,
        handleCloseDocData,
        typedReconType,
        reconViewsConfigs,
        isPurchaseTrinoEnabled,
        ownerId,
      });

      // Add the funnel metric tracking logic
      const eventName =
        typedSection === 'summary'
          ? GLReconEventNames.gl_recon_summary_deeplink_modal_selected_tab
          : GLReconEventNames.gl_recon_document_deeplink_modal_selected_tab;

      trackGLReconEvent(eventName, {
        primaryDetailsFieldName: EventPrimaryDetailsFieldName.selected_tab,
        primaryDetailsFieldValue: props?.tabConfig?.[0]?.TabTitle,
      });

      return props;
    }, [
      typedSection,
      openTotalDoc,
      documentData,
      handleCloseTotalDoc,
      handleCloseDocData,
      typedReconType,
      reconViewsConfigs,
      isPurchaseTrinoEnabled,
      trackGLReconEvent,
      ownerId,
    ]);
    const isReconConfigSettingsAvailable = useMemo(
      () =>
        !!reconSettingsData &&
        reconSettingsData?.data?.rows?.length > 0 &&
        !isReconSettingsDataLoading &&
        !isReconSettingsConfigLoading,
      [reconSettingsData, isReconSettingsDataLoading, isReconSettingsConfigLoading],
    );

    return (
      <>
        <div className={Styles['recon-dashboard-header']}>
          <Button
            className={Styles['back-btn']}
            hierarchy='text-tertiary'
            size='sm'
            iconLeft={<ArrowLeftSLabelIcon fill='#98A2B3' />}
            onClick={() => {
              route({
                newpathname: combinedProps?.homeRoute,
              });
            }}
          >
            Back to home
          </Button>
          <div className={Styles['content']}>
            <Text>{reconViewsConfigs.getReconHeading()}</Text>
          </div>
        </div>
        <If condition={reconViewsConfigs.getIsMatchingLoading()}>
          <FullPageLoader />
        </If>
        <If condition={!reconViewsConfigs.getIsMatchingLoading()}>
          <div className={Styles['summary-page']}>
            <Tabs
              onTabChange={(_, tabId) => {
                onSectionChange(
                  _,
                  tabId,
                  sectionProps?.find((section) => section.sectionId === tabId)?.sectionName === 'document',
                );
              }}
              defaultTab={reconViewsConfigs?.getCurrentViewSection().key || defaultSection}
              contentClassName={Styles['tab-content']}
              variant='boxed'
            >
              {sectionProps?.map((section) => {
                const dataViewerProps = {
                  idempotentKey: section.dataBrowserIdempotentKey,
                  product: section.dataBrowserProduct,
                  tenant: section.dataBrowserTenant,
                  dataType: section.matchingType,
                  sortable: !!section.sortable,
                  filters: !!section.showFilters,
                  ...getDataViewerCustomProps(section?.sectionName),
                } as DataViewerProps;
                return (
                  <TabPane
                    key={section?.sectionId}
                    disabled={reconViewsConfigs?.showLoader && section?.sectionName !== 'summary'}
                    tab={
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {section?.sectionName === 'document_gl_view' && <LightningFillIcon />}
                        {section?.label}
                      </span>
                    }
                    tabId={section?.sectionId}
                  >
                    <If condition={!reconViewsConfigs.showLoader}>
                      <If condition={section?.sectionName === 'summary'}>
                        <PreSelectedFilter
                          currentMatchingResponse={reconViewsConfigs?.getCurrentMatchingResponse() || {}}
                          filterText={GLvsPRFilterText}
                          renderValue={renderFilters}
                        />
                        <Suspense fallback={<div>Loading...</div>}>
                          <ReconStatusDefinition reconStatusList={GlVsPrReconStatusList} />
                        </Suspense>
                      </If>
                      <DataViewer {...dataViewerProps} rls={rlsData?.data?.data} />
                    </If>
                    <Unless condition={!reconViewsConfigs.showLoader}>
                      <If condition={isGLStreamConfigSettingsEnabled ? isReconConfigSettingsAvailable : true}>
                        <ReconLoader
                          isDataViewReady={reconViewsConfigs?.getIsDataViewReady()}
                          reconInProgress={reconViewsConfigs?.getIsReconProgress()}
                          handleLoadRecon={reconViewsConfigs?.toggleDrawer}
                        />
                      </If>
                      <If condition={isGLStreamConfigSettingsEnabled && !isReconConfigSettingsAvailable}>
                        <GLReconConfigMissing />
                      </If>
                    </Unless>
                  </TabPane>
                );
              })}
            </Tabs>
          </div>
          <DocumentViewModal
            title={documentViewModalProps.title}
            subTitle={documentViewModalProps.subTitle}
            isOpen={documentViewModalProps.isOpen}
            onClose={documentViewModalProps.onClose}
            tabConfig={documentViewModalProps.tabConfig}
            tabIndex={tabIndex}
          />
        </If>
      </>
    );
  },
);
