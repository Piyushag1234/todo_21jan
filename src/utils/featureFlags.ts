import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { isFeatureAllowed } from 'enterprise-shell-remote/FeatureFlagUtil';
import { useMemo } from 'react';
export const GL_STREAM_BUSINESS_SELECTION = 'GL_STREAM_BUSINESS_SELECTION';
export const DATA_BROWSER_MATCH_CASE_BY_DEFAULT = 'DATA_BROWSER_MATCH_CASE_BY_DEFAULT';

export const useIsFeatureFlagEnabled = (featureFlag: string): boolean => {
  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();
  const isFeatureFlagEnabled = useMemo(() => {
    return Boolean(isFeatureAllowed(featureFlags, featureFlag));
  }, [featureFlags, featureFlag]);
  return isFeatureFlagEnabled;
};
