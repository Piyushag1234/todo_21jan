import { SideBarOption } from '@cleartax/mint';
import { GridFourIcon } from '@cleartax/icons';
import { RefreshCcw05SLabelIcon, Database01SBodytextIcon, ClockFastForwardSLabelIcon } from '@cleartax/ct-icons';
export enum SideBarOptionsEnum {
  Home = 'Home',
  DataBrowser = 'DataBrowser',
  Reconciliation = 'Reconciliation',
  ImportHistory = 'ImportHistory',
  GeneralLedgers = 'GeneralLedgers',
}

export const SideBarRoutes = {
  [SideBarOptionsEnum.Home]: '/gl-stream',
  [SideBarOptionsEnum.GeneralLedgers]: '/gl-stream/gl',
  [SideBarOptionsEnum.ImportHistory]: '/gl-stream/import-history',
  [SideBarOptionsEnum.Reconciliation]: '/gl-stream/reconciliation',
  [SideBarOptionsEnum.DataBrowser]: '/gl-stream/data-browser',
};

export const GLSteamDashboardRegex = /^\/gl-stream$/;

const GLStream: SideBarOption = {
  id: SideBarOptionsEnum.GeneralLedgers,
  label: 'GL Stream',
  path: SideBarRoutes[SideBarOptionsEnum.GeneralLedgers],
  selectedIcon: GridFourIcon,
  unselectedIcon: GridFourIcon,
};

const Home: SideBarOption = {
  id: SideBarOptionsEnum.Home,
  label: 'GL Stream',
  path: SideBarRoutes[SideBarOptionsEnum.Home],
  selectedIcon: GridFourIcon,
  unselectedIcon: GridFourIcon,
};

const ImportHistory: SideBarOption = {
  id: SideBarOptionsEnum.ImportHistory,
  label: 'Import History',
  path: SideBarRoutes[SideBarOptionsEnum.ImportHistory],
  selectedIcon: ClockFastForwardSLabelIcon,
  unselectedIcon: ClockFastForwardSLabelIcon,
};
const DataBrowser: SideBarOption = {
  id: SideBarOptionsEnum.DataBrowser,
  label: 'Data Browser',
  path: SideBarRoutes[SideBarOptionsEnum.DataBrowser],
  selectedIcon: Database01SBodytextIcon,
  unselectedIcon: Database01SBodytextIcon,
};
const Reconciliation: SideBarOption = {
  id: SideBarOptionsEnum.Reconciliation,
  label: 'Reconciliation',
  path: SideBarRoutes[SideBarOptionsEnum.Reconciliation],
  selectedIcon: RefreshCcw05SLabelIcon,
  unselectedIcon: RefreshCcw05SLabelIcon,
};

export const SideNav = {
  [SideBarOptionsEnum.Home]: Home,
  // [SideBarOptionsEnum.DataBrowser]: DataBrowser,
  // [SideBarOptionsEnum.Reconciliation]: Reconciliation,
  [SideBarOptionsEnum.ImportHistory]: ImportHistory,
};

export enum APP_NAV_VARIANT {
  ENTERPRISE_APP_SIDEBAR = 'ENTERPRISE_APP_SIDEBAR',
}
