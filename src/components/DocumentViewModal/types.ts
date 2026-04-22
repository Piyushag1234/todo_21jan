/* eslint-disable @typescript-eslint/no-explicit-any */
import { CurrentMatchingInfo } from '@/clients/recon-ultimatum';

export interface ModalProps {
  title: string;
  subTitle?: string;
  tabIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  handleTabChange?: (
    event: React.TouchEvent<Element> | null | KeyboardEvent | React.MouseEvent<HTMLDivElement, MouseEvent>,
    tabIndex?: number,
  ) => void;
  fullScreen?: boolean;
  data?: any;
  tabConfig?: TabConfig[];
  reconMatchingResponse?: CurrentMatchingInfo;
  dataBrowserProduct?: string;
  dataBrowserTenant?: string;
}

export interface TabConfig {
  TabTitle: string;
  disabled?: boolean;
  tabType?: string;
  component?: React.ReactNode;
  key?: string;
}

export interface SummaryFilterInput {
  key: string;
  op: string;
  value?: string;
}

export interface SummaryFilterOutput {
  columnId: string;
  op: string;
  value: string | null;
}

export interface HeaderProps {
  subTitle?: string;
  title: string;
  onClose?: (isOpen: boolean) => void;
  fullScreen?: boolean;
}
