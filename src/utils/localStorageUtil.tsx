/**
 * Creates a key using the gstinNodeId and current timestamp and coverts to base64
 */
export const getFilingLocalStorageKey = (nodeId: string): string => {
  const key = `${nodeId}_${Date.now()}`;
  return btoa(key);
};

/**
 * Generates a key for localstorage and stores the data in the localstorage.
 * if key already generated, we can send the key in the localStorageKey param
 */
export const generateKeyAndSaveDataToStorage = ({
  nodeId,
  pageContext,
  data,
  localStorageKey,
}: {
  nodeId?: string;
  pageContext?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
  localStorageKey?: string;
}): string => {
  const baseKeyWithoutContext = localStorageKey ? localStorageKey : getFilingLocalStorageKey(nodeId || '');
  const key = baseKeyWithoutContext + (pageContext ? `_${pageContext}` : '');
  localStorage.setItem(key, JSON.stringify({ ...data, application: 'CLEAR_INSIGHTS' }));
  return key;
};

/**
 * Gets the data for the particular localStoragekey
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDataFromLocalStorage = (localStorageKey: string, pageContext?: string): any => {
  const key = localStorageKey + (pageContext ? `_${pageContext}` : '');
  const storageData = localStorage.getItem(key);
  try {
    if (storageData) {
      return JSON.parse(storageData);
    }
    return null;
  } catch (e) {
    console.error(e);
    return null;
  }
};
