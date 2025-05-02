import React from 'react';
import JSZip from 'jszip';
import { buildTree, Directory } from './file-tree';

import { downloadCode } from 'one-integration/clients/api-wrapper';

type payload = {
  xErpInstanceId: string;
  xWorkspaceId: string;
};

export const useFilesFromObjectStore = (payload: payload, callback: (dir: Directory) => void) => {
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await downloadCode(payload);
        const jsZip = new JSZip();
        const zip = await jsZip.loadAsync(response.data);
        const root = await buildTree(zip);
        callback(root);
      } catch (error) {
        console.error('Error fetching or processing zip:', error);
      }
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
