import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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

const DATA_BROWSER_VIEW_TITLES: Record<string, string> = {
  [DataViewerViews.TRIAL_BALANCE]: 'Trial Balance',
  [DataViewerViews.GENERAL_LEDGER]: 'General Ledger',
  [DataViewerViews.PURCHASE_REGISTER]: 'Purchase Register',
  [DataViewerViews.SALES_REGISTER]: 'Sales Register',
};

const getDocumentTitle = (pathname: string, search: string): string => {
  const params = new URLSearchParams(search);
  let pageTitle = ROUTE_TITLES[pathname];

  if (pathname === '/gl-stream/reconciliation') {
    const reconType = params.get('reconType');
    if (reconType && reconType in GL_RECON_LABEL_MAP) {
      pageTitle = GL_RECON_LABEL_MAP[reconType as GL_RECON_TYPES];
    }
  }

  if (pathname === '/gl-stream/data-browser') {
    const view = params.get('view');
    if (view && view in DATA_BROWSER_VIEW_TITLES) {
      pageTitle = DATA_BROWSER_VIEW_TITLES[view];
    }
  }

  return pageTitle ? `${APP_TITLE} - ${pageTitle}` : APP_TITLE;
};

const PageTitleManager: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    document.title = getDocumentTitle(pathname, search);

    return () => {
      document.title = APP_TITLE;
    };
  }, [pathname, search]);

  return null;
};

export default PageTitleManager;
