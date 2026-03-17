import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLocationQuery } from '@cleartax/ui-repo';

const APP_TITLE = 'GL Stream';

const ROUTE_TITLES: Record<string, string> = {
  '/gl-stream': 'LP1',
  '/gl-stream/data-browser': 'Data Browser',
  '/gl-stream/import-history': 'Import History',
  '/gl-stream/gl-config': 'GL Config',
  '/gl-stream/reconciliation': 'Reconciliation',
};

const RECON_TYPE_TITLES: Record<string, string> = {
  IND_GL_VS_PR: 'Input Tax GL vs PR',
  IND_GL_VS_SR: 'Output Tax GL vs SR',
  IND_EXP_GL_VS_PR: 'Expense GL vs PR',
  IND_REV_GL_VS_SR: 'Revenue GL vs SR',
  IND_GL_VS_TDP: 'TDS Payable GL vs TDS Deductions',
};

const DATA_BROWSER_VIEW_TITLES: Record<string, string> = {
  trialBalance: 'Trial Balance',
  generalLedger: 'General Ledger',
  purchaseRegister: 'Purchase Register',
  salesRegister: 'Sales Register',
};

const PageTitleManager: React.FC = () => {
  const { pathname } = useLocation();
  const { query } = useLocationQuery();

  useEffect(() => {
    let pageTitle = ROUTE_TITLES[pathname];

    if (pathname === '/gl-stream/reconciliation' && query.reconType) {
      const reconType = Array.isArray(query.reconType) ? query.reconType[0] : query.reconType;
      pageTitle = RECON_TYPE_TITLES[reconType as string] ?? 'Reconciliation';
    }

    if (pathname === '/gl-stream/data-browser' && query.view) {
      const view = Array.isArray(query.view) ? query.view[0] : query.view;
      pageTitle = DATA_BROWSER_VIEW_TITLES[view as string] ?? 'Data Browser';
    }

    document.title = pageTitle ? `${APP_TITLE} - ${pageTitle}` : APP_TITLE;
  }, [pathname, query.reconType, query.view]);

  useEffect(() => {
    return () => {
      document.title = APP_TITLE;
    };
  }, []);

  return null;
};

export default PageTitleManager;
