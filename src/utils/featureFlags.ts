import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { isFeatureAllowed } from 'enterprise-shell-remote/FeatureFlagUtil';
import { useMemo } from 'react';
export const GL_STREAM_BUSINESS_SELECTION = 'GL_STREAM_BUSINESS_SELECTION';
export const DATA_BROWSER_MATCH_CASE_BY_DEFAULT = 'DATA_BROWSER_MATCH_CASE_BY_DEFAULT';
export const GL_SALES_TRINO_ENABLED = 'GL_SALES_TRINO_ENABLED';
export const GL_PURCHASE_TRINO_ENABLED = 'GL_PURCHASE_TRINO_ENABLED';
export const GL_SALES_TRINO_ICEBERG_VIEW_ENABLED = 'GL_SALES_TRINO_ICEBERG_VIEW_ENABLED';
export const GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED = 'GL_PURCHASE_TRINO_ICEBERG_VIEW_ENABLED';
export const GL_STREAM_CONFIG_SETTINGS_ENABLED = 'GL_STREAM_CONFIG_SETTINGS_ENABLED';
export const GL_STREAM_LICENSING_ENABLED = true;
export const GL_STREAM_CONFIG_BANNER_ENABLED = 'GL_STREAM_CONFIG_BANNER_ENABLED';

export const HIDE_ONBOARDING_MODAL = 'HIDE_ONBOARDING_MODAL';
export const GL_STREAM_INGESTION_LICENSE_ENABLED = 'GL_STREAM_INGESTION_LICENSE_ENABLED';
export const ENABLE_NEW_GL_RECON_UI = 'ENABLE_NEW_GL_RECON_UI';
export const ENABLE_NEW_GL_VS_PR_UI = 'ENABLE_NEW_GL_VS_PR_UI';
export const ENABLE_NEW_GL_VS_SR_UI = 'ENABLE_NEW_GL_VS_SR_UI';
export const ENABLE_NEW_EXP_GL_VS_PR_UI = 'ENABLE_NEW_EXP_GL_VS_PR_UI';
export const ENABLE_NEW_REV_GL_VS_SR_UI = 'ENABLE_NEW_REV_GL_VS_SR_UI';
export const ENABLE_NEW_GL_VS_TDP_UI = 'ENABLE_NEW_GL_VS_TDP_UI';
export const DATA_BROWSER_SAVED_VIEWS_ENABLED = 'ENABLE_DATA_BROWSER_SAVED_VIEWS';
export const ENABLE_NEW_RECON_SAVED_VIEWS = 'ENABLE_NEW_RECON_SAVED_VIEWS';

export const SHOW_TAB_VIEW_SALES_REGISTER_DATA_BROWSER = 'SHOW_TAB_VIEW_SALES_REGISTER_DATA_BROWSER';
export const GL_SALES_NEW_INGESTION_UI = 'GL_SALES_NEW_INGESTION_UI';

export const useIsFeatureFlagEnabled = (featureFlag: string): boolean => {
  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();
  const isFeatureFlagEnabled = useMemo(() => {
    return Boolean(isFeatureAllowed(featureFlags, featureFlag));
  }, [featureFlags, featureFlag]);
  return isFeatureFlagEnabled;
};

export const areAllFeaturesPresent = (featureFlagStateData: any, featuresToCheck: string[]): boolean => {
  const featureSet = new Set(featureFlagStateData.map((item: any) => item?.feature));
  return featuresToCheck.every((feature) => featureSet.has(feature));
};
