import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLocationQuery } from '@cleartax/ui-repo';
import { ParsedQs } from 'qs';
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

const getDocumentTitle = (pathname: string, query: ParsedQs): string => {
  let pageTitle = ROUTE_TITLES[pathname];

  if (pathname === '/gl-stream/reconciliation' && typeof query.reconType === 'string') {
    pageTitle = query.reconType in GL_RECON_LABEL_MAP
      ? GL_RECON_LABEL_MAP[query.reconType as GL_RECON_TYPES]
      : 'Reconciliation';
  }

  if (pathname === '/gl-stream/data-browser' && typeof query.view === 'string') {
    pageTitle = DATA_BROWSER_VIEW_TITLES[query.view as DataViewerViews] ?? 'Data Browser';
  }

  return pageTitle ? `${APP_TITLE} - ${pageTitle}` : APP_TITLE;
};

const PageTitleManager: React.FC = () => {
  const { pathname } = useLocation();
  const { query } = useLocationQuery();

  useEffect(() => {
    document.title = getDocumentTitle(pathname, query);
  }, [pathname, query.reconType, query.view]);

  useEffect(() => {
    return () => {
      document.title = APP_TITLE;
    };
  }, []);

  return null;
};

export default PageTitleManager;
