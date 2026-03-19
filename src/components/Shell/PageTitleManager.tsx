import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLocationQuery } from '@cleartax/ui-repo';
import { GL_RECON_TYPES, GL_RECON_LABEL_MAP } from '@/components/Launchpad/Launchpad1Cards/constant';
import { DataViewerViews } from '@/components/DataBrowser/types';

const APP_TITLE = 'GL Stream';

const ROUTE_TITLES: Record<string, string> = {
  '/gl-stream': 'LP1',
  '/gl-stream/data-browser': 'Data Browser',
  '/gl-stream/import-history': 'Import History',
  '/gl-stream/gl-config': 'GL Config',
  '/gl-stream/reconciliation': 'Reconciliation',
};

const DATA_BROWSER_VIEW_TITLES: Record<DataViewerViews, string> = {
  [DataViewerViews.TRIAL_BALANCE]: 'Trial Balance',
  [DataViewerViews.GENERAL_LEDGER]: 'General Ledger',
  [DataViewerViews.PURCHASE_REGISTER]: 'Purchase Register',
  [DataViewerViews.SALES_REGISTER]: 'Sales Register',
};

const getDocumentTitle = (pathname: string, query: Record<string, string | string[]>): string => {
  let pageTitle = ROUTE_TITLES[pathname];

  if (pathname === '/gl-stream/reconciliation' && query.reconType) {
    const reconType = (Array.isArray(query.reconType) ? query.reconType[0] : query.reconType) as GL_RECON_TYPES;
    pageTitle = GL_RECON_LABEL_MAP[reconType] ?? 'Reconciliation';
  }

  if (pathname === '/gl-stream/data-browser' && query.view) {
    const view = (Array.isArray(query.view) ? query.view[0] : query.view) as DataViewerViews;
    pageTitle = DATA_BROWSER_VIEW_TITLES[view] ?? 'Data Browser';
  }

  return pageTitle ? `${APP_TITLE} - ${pageTitle}` : APP_TITLE;
};

const PageTitleManager: React.FC = () => {
  const { pathname } = useLocation();
  const { query } = useLocationQuery();

  useEffect(() => {
    document.title = getDocumentTitle(pathname, query);

    return () => {
      document.title = APP_TITLE;
    };
  }, [pathname, query.reconType, query.view]);

  return null;
};

export default PageTitleManager;
