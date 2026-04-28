import { SideBarOption } from '@cleartax/mint';
import { GearDuotoneIcon, GridFourIcon, EwbSettingsIcon as GlConfigIcon } from '@cleartax/icons';
import { RefreshCcw05SLabelIcon, Database01SBodytextIcon, ClockFastForwardSLabelIcon, Share02SLabelIcon } from '@cleartax/ct-icons';
export enum SideBarOptionsEnum {
  Home = 'Home',
  DataBrowser = 'DataBrowser',
  Reconciliation = 'Reconciliation',
  ImportHistory = 'ImportHistory',
  BusinessMapping = 'BusinessMapping',
  GeneralLedgers = 'GeneralLedgers',
  Settings = 'Settings',
  ReconConfig = 'ReconConfig',
}

export const SideBarRoutes = {
  [SideBarOptionsEnum.Home]: '/gl-stream',
  [SideBarOptionsEnum.GeneralLedgers]: '/gl-stream/gl',
  [SideBarOptionsEnum.ImportHistory]: '/gl-stream/import-history',
  [SideBarOptionsEnum.BusinessMapping]: '/gl-stream/business-mapping',
  [SideBarOptionsEnum.Reconciliation]: '/gl-stream/reconciliation',
  [SideBarOptionsEnum.DataBrowser]: '/gl-stream/data-browser',
  [SideBarOptionsEnum.Settings]: '/settings',
  [SideBarOptionsEnum.ReconConfig]: '/gl-stream/gl-config',
};

export const GLSteamDashboardRegex = /^\/gl-stream$/;

const Settings: SideBarOption = {
  id: SideBarOptionsEnum.Settings,
  label: 'Settings',
  path: `${SideBarRoutes[SideBarOptionsEnum.Settings]}?product=ENTERPRISE`,
  selectedIcon: GearDuotoneIcon,
  unselectedIcon: GearDuotoneIcon,
};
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

const BusinessMapping: SideBarOption = {
  id: SideBarOptionsEnum.BusinessMapping,
  label: 'Business Mapping',
  path: SideBarRoutes[SideBarOptionsEnum.BusinessMapping],
  selectedIcon: Share02SLabelIcon,
  unselectedIcon: Share02SLabelIcon,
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

export const GlReconConfig: SideBarOption = {
  id: SideBarOptionsEnum.ReconConfig,
  label: 'GL Config',
  path: SideBarRoutes[SideBarOptionsEnum.ReconConfig],
  selectedIcon: GlConfigIcon,
  unselectedIcon: GlConfigIcon,
};

// When updating SideNav, also update SideNavWithReconConfig
export const SideNav = {
  [SideBarOptionsEnum.Home]: Home,
  // [SideBarOptionsEnum.DataBrowser]: DataBrowser,
  // [SideBarOptionsEnum.Reconciliation]: Reconciliation,
  [SideBarOptionsEnum.ImportHistory]: ImportHistory,
};

// When updating SideNavWithReconConfig, also update SideNav
export const SideNavWithReconConfig = {
  [SideBarOptionsEnum.Home]: Home,
  // [SideBarOptionsEnum.DataBrowser]: DataBrowser,
  // [SideBarOptionsEnum.Reconciliation]: Reconciliation,
  [SideBarOptionsEnum.ReconConfig]: GlReconConfig,
  [SideBarOptionsEnum.ImportHistory]: ImportHistory,
  [SideBarOptionsEnum.BusinessMapping]: BusinessMapping,
};

export const SideNavBottom = {
  [SideBarOptionsEnum.Settings]: Settings,
};

export const SideNavList = [
  {
    id: 'glStreamTopNav',

    navOptions: SideNav,
  },
  {
    id: 'glStreamBottonNav',
    isLastOption: true,
    navOptions: SideNavBottom,
  },
];

export enum APP_NAV_VARIANT {
  ENTERPRISE_APP_SIDEBAR = 'ENTERPRISE_APP_SIDEBAR',
}
