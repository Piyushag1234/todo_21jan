import { GearDuotoneIcon } from '@cleartax/icons';
import { SideBarOption } from '@cleartax/mint';

export enum APP_NAV_VARIANT {
  ENTERPRISE_APP_SIDEBAR = 'ENTERPRISE_APP_SIDEBAR',
}

export enum SideBarOptionsEnum {
  OneIntegrationSettings = 'OneIntegrationSettings',
}

export const SideBarRoutes = {
  [SideBarOptionsEnum.OneIntegrationSettings]: '/settings?product=ENTERPRISE&settingType=PROFILE',
};

export const OneIntegrationSettings: SideBarOption = {
  id: SideBarOptionsEnum.OneIntegrationSettings,
  label: 'Settings',
  path: SideBarRoutes[SideBarOptionsEnum.OneIntegrationSettings],
  selectedIcon: GearDuotoneIcon,
  unselectedIcon: GearDuotoneIcon,
};

export const SideNav = {
  [SideBarOptionsEnum.OneIntegrationSettings]: OneIntegrationSettings,
};
