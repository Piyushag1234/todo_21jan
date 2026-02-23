import { useEffect, useMemo, useRef, useState } from 'react';
import { S3TableSyncResponseSyncStateEnum } from '@/clients/ingestion-config-service';
import { useGetPublicS3TableSync } from '@/queries/IngestionController';
import useInterval from '@/shared/hooks/useInterval';
import { getOrgIdFromStorage } from 'utils/common';
import { TemplateType } from '@/queries/types';

interface UseSyncStatusParams {
  templateType: TemplateType;
  gstinNodeIds?: string[];
}

interface UseSyncStatusReturn {
  syncStatus: S3TableSyncResponseSyncStateEnum;
  isSyncFailed: boolean;
  hasPendingUpdates: boolean;
  /** Whether data is viewable (IN_SYNC or NOT_IN_SYNC with pending updates) */
  isDataViewable: boolean;
  /** Becomes true once when sync completes after pending updates — consumer should trigger data reload */
  shouldReloadData: boolean;
  /** Call this after handling the reload to reset the flag */
  clearReloadFlag: () => void;
}

export const useSyncStatus = ({ templateType, gstinNodeIds }: UseSyncStatusParams): UseSyncStatusReturn => {
  const [isSyncFailed, setIsSyncFailed] = useState(false);
  const [hasPendingUpdates, setHasPendingUpdates] = useState(false);
  const [shouldReloadData, setShouldReloadData] = useState(false);
  const prevHasPendingUpdatesRef = useRef(false);
  const [syncStatus, setSyncStatus] = useState<S3TableSyncResponseSyncStateEnum>(
    S3TableSyncResponseSyncStateEnum.InProgress,
  );

  const {
    data: syncTableData,
    refetch: refetchS3SyncData,
    isError: isInternalS3TableSyncError,
  } = useGetPublicS3TableSync(getOrgIdFromStorage(), templateType, gstinNodeIds);

  const pollingDelay = useMemo<number | null>(() => {
    const state = syncTableData?.data?.syncState;
    const pendingUpdates = syncTableData?.data?.hasPendingUpdates ?? false;
    setSyncStatus(state ?? S3TableSyncResponseSyncStateEnum.InProgress);
    setHasPendingUpdates(pendingUpdates);

    if (isInternalS3TableSyncError || isSyncFailed) {
      setIsSyncFailed(true);
      return null;
    }

    if (state === S3TableSyncResponseSyncStateEnum.NotInSync) {
      if (pendingUpdates) {
        return 5000;
      }
      setIsSyncFailed(true);
      return null;
    }

    if (state === S3TableSyncResponseSyncStateEnum.InSync) {
      if (prevHasPendingUpdatesRef.current) {
        setShouldReloadData(true);
        prevHasPendingUpdatesRef.current = false;
      }
      return null;
    }

    return 5000;
  }, [
    syncTableData?.data?.syncState,
    syncTableData?.data?.hasPendingUpdates,
    isInternalS3TableSyncError,
    isSyncFailed,
  ]);

  useEffect(() => {
    if (hasPendingUpdates) {
      prevHasPendingUpdatesRef.current = true;
    }
  }, [hasPendingUpdates]);

  useInterval(() => {
    refetchS3SyncData();
  }, pollingDelay);

  const isDataViewable =
    syncStatus === S3TableSyncResponseSyncStateEnum.InSync ||
    (syncStatus === S3TableSyncResponseSyncStateEnum.NotInSync && hasPendingUpdates);

  const clearReloadFlag = () => {
    setShouldReloadData(false);
  };

  return {
    syncStatus,
    isSyncFailed,
    hasPendingUpdates,
    isDataViewable,
    shouldReloadData,
    clearReloadFlag,
  };
};
