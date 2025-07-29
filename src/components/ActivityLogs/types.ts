// types
import { DownloadRequest } from '@/clients/one-integration-api';
import { UseMutateFunction } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

export interface CustomRowCheckboxProps {
  indeterminate?: boolean;
  checked?: boolean;
  className?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  dataId?: string;
}

export interface ActionCellProps {
  actionList: Array<{
    heading: string;
    actions: Array<{
      icon?: React.ReactElement;
      id: string;
      label: string;
      secondaryLabel?: string;
      onActionClick?: (id: string, toggleDropDown?: () => void) => void;
      disabled?: boolean;
      disabledTooltip?: string;
    }>;
  }>;
}

export interface PortalContentProps {
  children: React.ReactNode;
  triggerRef: React.RefObject<HTMLDivElement>;
  isOpen: boolean;
}

export interface ActivityLogsTableHeaderProps {
  onBack?: () => void;
  onCreateActivity?: () => void;
}

export interface ActionGroupProps {
  onClickDownload: UseMutateFunction<
    AxiosResponse<string, any>,
    unknown,
    {
      xErpInstanceId: string;
      downloadRequest: DownloadRequest;
    },
    unknown
  >;
  erpInstanceId: string;
}

export interface MultiSelectDropdownProps {
  options: string[];
  defaultOptions: string[] | undefined;
  onChange: (vals: string[]) => void;
}

export interface NumberInputProps {
  value: string;
  onChange: (val: string) => void;
}

export interface RadioGroupVerticalProps {
  options: string[];
  defaultValue: string;
  onChange: (val: string) => void;
  className?: string;
}

export interface SingleSelectDropdownProps {
  options: string[];
  defaultOption: string;
  placeholder: string;
  onChange: (val: any) => void;
}

export interface UseActivityLogsTableResponse {
  models: {
    isFetchingRlsToken: boolean;
    rlsTokenData: any;
  };
  actions: {
    getPresignedUrl: (params: any) => void;
    getRequestLevelDownload: (params: any) => void;
    triggerManualCommand: (params: any) => void;
    abortTrigger: (params: any) => void;
    createNewActivity: (params: any) => void;
    handleCreateActivity: () => void;
    handleCloseCreateActivityModal: () => void;
    handleBackButtonClick: () => void;
    handleCellClick: (actionType: string, info: any) => void;
    getDbtLogsByCommand: (params: any) => void;
  };
}

export type DataBrowserCustomRenderer = Record<string, (info: any) => React.ReactNode>;
