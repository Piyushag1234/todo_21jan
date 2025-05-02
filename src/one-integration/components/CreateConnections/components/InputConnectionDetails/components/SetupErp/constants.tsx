// icons
import {
  ClipboardTextIcon,
  CloudArrowDownIcon,
  FileSquareRoundedIcon,
  GearSixIcon,
  LinkIcon,
  NumberFourIcon,
  NumberOneIcon,
  NumberThreeIcon,
  NumberTwoIcon,
} from '@cleartax/icons';

// styles
import * as Styles from './SetupErp.module.scss';
import React from 'react';

export const ERP_CONFIG_HELP_VIDEO = 'HRtOB1POLoQ';

export const SetupERPHeaderProps = {
  heading: {
    text: 'Set-up ERP with PAT Installation',
  },
};

export enum SetUpERPStepEnum {
  DOWNLOAD_PACKAGE = 'DOWNLOAD_PACKAGE',
  ERP_CONFIGURATION = 'ERP_CONFIGURATION',
  ESTABLISH_CONNECTION = 'ESTABLISH_CONNECTION',
  PAT_FILE_CONFIGURATION = 'PAT_FILE_CONFIGURATION',
  STEPS_TO_DO = 'STEPS_TO_DO',
}

export const SetUpERPStepConfig = {
  [SetUpERPStepEnum.DOWNLOAD_PACKAGE]: {
    title: 'Download PAT Package',
    subtitle: 'to allow us to connect to your ERP, you must first install this bundle.',
    iconStart: <CloudArrowDownIcon />,
  },
  [SetUpERPStepEnum.ERP_CONFIGURATION]: {
    title: 'ERP Configuration',
    iconStart: <GearSixIcon />,
  },
  [SetUpERPStepEnum.ESTABLISH_CONNECTION]: {
    title: 'Token Generation',
    iconStart: <LinkIcon />,
  },
  [SetUpERPStepEnum.PAT_FILE_CONFIGURATION]: {
    title: 'PAT File Configuration',
    iconStart: <FileSquareRoundedIcon />,
  },
  [SetUpERPStepEnum.STEPS_TO_DO]: {
    title: 'Steps to do',
    iconStart: <ClipboardTextIcon />,
  },
};

export const ErpConfigurationBulletPoints = [
  {
    title: 'Whitelist hostname/IP(outbound traffic) to enable connectivity from ERP',
    subTitle: '',
    headerIcon: <NumberOneIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />,
    helpUrl: 'https://docs.cleartax.in/cleartax-docs/clear-finance-cloud/cfc-api-reference',
  },
  {
    title: 'Install TLS/SSL certificates',
    headerIcon: <NumberTwoIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />,
    helpUrl: 'https://docs.cleartax.in/cleartax-docs/clear-finance-cloud/cfc-api-reference',
  },
  {
    title: 'Maintain ICM Parameters',
    headerIcon: <NumberThreeIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />,
    helpUrl:
      'https://docs.cleartax.in/cleartax-docs/add-ons-and-extensions/sap-add-on/sap-connectivity-checklist/steps-to-check-icm-settings-in-sap#icm-parameters-required-in-all-instance-profiles',
  },
  {
    title: 'Create RFC in SAP and do connectivity test and check the response status code should be 200',
    headerIcon: <NumberFourIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />,
    helpUrl:
      'https://docs.cleartax.in/cleartax-docs/add-ons-and-extensions/sap-add-on/sap-connectivity-checklist/steps-to-test-connectivity-in-sap',
  },
];

export const PatFileConfigurationBulletPoints = [
  {
    title: 'Maintain endpoints in ERP',
    subTitle: 'Checkout Api endpoints',
    headerIcon: <NumberOneIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />,
  },
];

export enum CopyClipBoardEnum {
  AUTH = 'AUTH',
  ERP_INSTANCE_ID = 'ERP_INSTANCE_ID',
  GENERATE_PRESIGN = 'GENERATE_PRESIGN',
  GET_COMMAND = 'GET_COMMAND',
  HOSTNAME = 'HOSTNAME',
  PING = 'PING',
  POST_COMMAND = 'POST_COMMAND',
}

export const getCopiedDetailsToClipboard = ({ erpInstanceId }: { erpInstanceId: string }) => {
  return [
    {
      label: CopyClipBoardEnum.AUTH,
      value: 'Use the access token generated in above step',
    },
    {
      label: CopyClipBoardEnum.ERP_INSTANCE_ID,
      value: erpInstanceId,
    },
    {
      label: CopyClipBoardEnum.GENERATE_PRESIGN,
      value: '/one-integration/action/pre_sign?file_name=&FILE&command_',
    },
    {
      label: CopyClipBoardEnum.GET_COMMAND,
      value: '/one-integration/command/get',
    },
    {
      label: CopyClipBoardEnum.HOSTNAME,
      value: `${process.env.CONNECTION_HOSTNAME}`,
    },
    {
      label: CopyClipBoardEnum.PING,
      value: '/one-integration/erp_connection/ping',
    },
    {
      label: CopyClipBoardEnum.POST_COMMAND,
      value: '/one-integration/command/send/result',
    },
  ];
};
