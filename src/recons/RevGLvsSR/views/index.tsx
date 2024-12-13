import get from 'lodash/get';
import React, { useCallback, useMemo, useState } from 'react';

// types
// import { ReconRequestDtoMatchTypeEnum } from 'clients/recon-ultimatum';
// import { ReconProps } from 'framework/container/types';
// import { useReconViewsProps } from 'framework/hooks/headless-controller/useReconViews/types';
// import { DataViewerCustomAction, DataViewerProps } from 'framework/modules/recon-views/data-viewer/types';

// components
import { Button, FullPageLoader, If, TabPane, Tabs, Text, Unless } from '@cleartax/mint';

// styles
import Styles from 'framework/container/Recon.module.scss';
import DocumentStyles from 'framework/integrations/RevGLvsSR/views/ViewStyles/Document.module.scss';
import SummaryStyles from 'framework/integrations/RevGLvsSR/views/ViewStyles/Summary.module.scss';

// components
// import PreSelectedFilter from 'framework/components/PreSelectedFilter';
// import { ReconLoader } from 'framework/components/ReconLoader';
// import { ReconStatusDefinition } from 'framework/components/ReconStatusDefinition';
// import {
//   getDocumentViewModalProps,
//   REV_GL_VS_SR_RECON_DOWNLOAD_CONFIG,
//   RevGlVsSrReconStatusList,
//   RevGLvsSRRenderFilter,
// } from 'framework/integrations/config/RevGLvsSR';

// constants
// import { RevGLvsSRFilterText } from 'framework/integrations/config/RevGLvsSR';

// icons
import { ArrowLeftSLabelIcon, RefreshCcw05LBodytextIcon } from '@cleartax/ct-icons';

// utils
// import { getDataViewPreFilters } from 'framework/modules/recon-views/data-viewer/utils';
// import { getCustomRenderer } from 'framework/utils';

// hooks
// import { useGenerateRlsTokenWrapper } from 'framework/hooks/apis/recon-ultimatum/useGenerateRlsToken';

// custom renderers
// import LastRunReconTime from 'framework/components/LastRunReconTime';
// import { useQueryManager } from 'framework/hooks/utility/useQueryManager';
// import {
//   RevGLvsSRCustomRenderer,
//   RevGLvsSRReconViewsColumns,
// } from 'framework/integrations/RevGLvsSR/views/custom-renderer';
// import { DataViewer } from 'framework/modules/recon-views';
// import DocumentViewModal from 'framework/components/DocumentLevel/DocumentViewModal';
import { useLocationQuery } from '@cleartax/ui-repo';
import {
  DocumentViewModal,
  getCustomRenderer,
  LastRunReconTime,
  PreSelectedFilter,
  ReconLoader,
  ReconProps,
  ReconRequestDtoMatchTypeEnum,
  ReconStatusDefinition,
  useGenerateRlsTokenWrapper,
  useQueryManager,
  useReconViewsProps,
} from '@cleartax/clear-recon-ui-core';
import {
  getDocumentViewModalProps,
  REV_GL_VS_SR_RECON_DOWNLOAD_CONFIG,
  RevGLvsSRFilterText,
  RevGlVsSrReconStatusList,
  RevGLvsSRRenderFilter,
} from '@/recons/config/RevGLvsSR';
import { RevGLvsSRCustomRenderer, RevGLvsSRReconViewsColumns } from './custom-renderer';
import { DataViewerCustomAction, DataViewerProps } from '@/recons/data-viewer/types';
import { getDataViewPreFilters } from '@/recons/data-viewer/utils';
import { DataViewer } from '@/recons/data-viewer';

export const Views: React.FC<ReconProps & { reconViewsConfigs: useReconViewsProps }> = React.memo(
  ({ reconViewsConfigs, ...props }) => {
    const [openTotalDoc, setOpenTotalDoc] = useState<unknown>();
    const [documentData, setDocumentData] = useState<unknown>();
    const [tabIndex, setTabIndex] = useState<number>(0);
    const { route, query } = useQueryManager();

    const { taskId: currentMatchingTaskId = '' } = useMemo(
      () => reconViewsConfigs?.getCurrentMatchingResponse()?.payload || {},
      [reconViewsConfigs],
    );

    const rlsData = useGenerateRlsTokenWrapper(
      {
        tableType: new Set(['REV_GL_VS_SR_MATCHING']),
        xCleartaxTenant: 'GL_STREAM',
        xMatchingTaskId: currentMatchingTaskId,
        xOrganisationId: props.orgId,
      },
      props.axiosInstance,
    );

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
                toggleDropdown && toggleDropdown();
              },
            },
          ],
        },
      ] as DataViewerCustomAction[];
    }, [reconViewsConfigs]);

    const handleSummaryCellClick = useCallback(
      (info: unknown, isAction?: boolean, isCell?: boolean) => {
        const matchingStatusCellValue = get(info, 'row.original.matching_status');
        const parentKey = get(info, 'row.original._parent');
        if (isAction) {
          const reconType = get(query, 'reconType', ReconRequestDtoMatchTypeEnum.IndRevGlVsSr);
          const actionFilter = !!parentKey
            ? `&matching_status=${parentKey}&sub_bucket=${matchingStatusCellValue}`
            : `&matching_status=${matchingStatusCellValue}`;

          route({
            newpathname: `${props.homeRoute}/reconciliation`,
            query: `reconType=${reconType}&section=${'document'}${actionFilter}`,
          });
        }

        if (isCell) {
          const columnId = get(info, 'column.id');
          const isTotal = matchingStatusCellValue === 'Total';
          const totalCellSRorGL = columnId === 'no_of_docs_gl' || columnId === 'no_of_docs_sr';
          if (isTotal && totalCellSRorGL) {
            setOpenTotalDoc(info); //TODO: enable once the modal is ready
          }
          if (columnId === 'no_of_docs_gl') setTabIndex(1);
          if (columnId === 'no_of_docs_pr') setTabIndex(0);
        }
      },
      [props.homeRoute, query, route],
    );

    const handleDocCellClick = useCallback((info: any) => {
      if (get(info, 'getValue')() === null) return;
      const columnId = get(info, 'column.id');
      if (columnId === 'document_number_GL' || columnId === 'document_number_SR') {
        setDocumentData(get(info, 'row.original')); // TODO: enable once the modal is ready
      }
      if (columnId === 'document_number_GL') setTabIndex(1);
      if (columnId === 'document_number_PR') setTabIndex(0);
    }, []);

    const handleCloseTotalDoc = useCallback(() => {
      setOpenTotalDoc(undefined);
    }, []);

    const handleCloseDocData = useCallback(() => {
      setDocumentData(undefined);
    }, []);

    // Get default section and props for each section from the view configurations
    const { sectionProps, onSectionChange, defaultSection } = reconViewsConfigs.getReconViewConfig();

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
        downloadConfig: REV_GL_VS_SR_RECON_DOWNLOAD_CONFIG,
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
            RevGLvsSRCustomRenderer.summary,
            RevGLvsSRReconViewsColumns.summary,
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
        downloadConfig: REV_GL_VS_SR_RECON_DOWNLOAD_CONFIG,
        tableConfig: {
          customRenderers: getCustomRenderer(
            RevGLvsSRCustomRenderer.document,
            RevGLvsSRReconViewsColumns.document,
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
      [customReconTimeComponent, handleDocCellClick, query?.matching_status, query?.sub_bucket],
    );

    const getDataViewerCustomProps = (section: string) => {
      switch (section) {
        case 'summary':
          return customSummaryProps;
        case 'document':
          return customDocumentViewProps;
        default:
          return customSummaryProps;
      }
    };

    const {
      query: { section },
    } = useLocationQuery();
    const typedSection = section as string | string[] | undefined;
    const typedReconType = props.reconType;

    const documentViewModalProps = useMemo(
      () =>
        getDocumentViewModalProps({
          typedSection,
          openTotalDoc,
          documentData,
          handleCloseTotalDoc,
          handleCloseDocData,
          typedReconType,
          reconViewsConfigs,
        }),
      [
        typedSection,
        openTotalDoc,
        documentData,
        handleCloseTotalDoc,
        handleCloseDocData,
        typedReconType,
        reconViewsConfigs,
      ],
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
                    disabled={reconViewsConfigs?.showLoader && section?.sectionName === 'document'}
                    tab={section?.label}
                    tabId={section?.sectionId}
                  >
                    <If condition={!reconViewsConfigs.showLoader}>
                      <If condition={section?.sectionName === 'summary'}>
                        <PreSelectedFilter
                          currentMatchingResponse={reconViewsConfigs?.getCurrentMatchingResponse() || {}}
                          filterText={RevGLvsSRFilterText}
                          renderValue={RevGLvsSRRenderFilter}
                        />
                        <ReconStatusDefinition reconStatusList={RevGlVsSrReconStatusList} />
                      </If>
                      <DataViewer {...dataViewerProps} rls={rlsData?.data?.data} />
                    </If>
                    <Unless condition={!reconViewsConfigs.showLoader}>
                      <ReconLoader
                        isDataViewReady={reconViewsConfigs?.getIsDataViewReady()}
                        reconInProgress={reconViewsConfigs?.getIsReconProgress()}
                        handleLoadRecon={reconViewsConfigs?.toggleDrawer}
                      />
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
