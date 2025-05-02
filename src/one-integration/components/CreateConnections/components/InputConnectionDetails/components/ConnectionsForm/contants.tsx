// component
import { CodeIcon, WarningCircleIcon } from '@cleartax/icons';
import { Label, Stack } from '@cleartax/mint';
import { FormBuilderFieldType, FromBuilderGroupConfigType } from '@cleartax/mtsg-ui';
// constants
import { hostNameAndIpRegexString, numberRegexString } from 'one-integration/constants/regex';
// types
import {
  GetConnectionConfigProps,
  GetMandatoryFieldsConfigProps,
} from 'one-integration/components/CreateConnections/types';
// styles
import * as Styles from '../../InputConnectionDetails.module.scss';
import React from 'react';

export const ConnectionFormHeaderProps = {
  heading: {
    text: 'Input Connection Details',
  },
};

export const VPN_SOFTWARE_OPTIONS = [
  {
    label: 'Accelpro',
    value: 'Accelpro',
  },
  {
    label: 'Forticlient',
    value: 'Forticlient',
  },
  {
    label: 'SonicWall Global VPN',
    value: 'SonicWall Global VPN',
  },
  {
    label: 'Global Protect',
    value: 'Global Protect',
  },
  {
    label: 'GLOBAL VPN CLIENT (GVC)',
    value: 'GLOBAL VPN CLIENT (GVC)',
  },
  {
    label: 'Sophos Connect',
    value: 'Sophos Connect',
  },
  {
    label: 'Hysecure',
    value: 'Hysecure',
  },
  // {
  //   label: 'Other',
  //   value: 'Other',
  // },
];

export enum ValidationRuleEnum {
  MAX_LENGTH = 'MAX_LENGTH',
  MIN_LENGTH = 'MIN_LENGTH',
  PATTERN = 'PATTERN',
  MAX_VALUE = 'MAX_VALUE',
  MIN_VALUE = 'MIN_VALUE',
  REQUIRED = 'REQUIRED',
}

export enum ConnectionFormStepEnum {
  MANDATORY_FIELDS = 'MANDATORY_FIELDS',
  DEV_FIELDS = 'DEV_FIELDS',
  QA_FIELDS = 'QA_FIELDS',
}

export const ConnectionFormStepConfig = {
  [ConnectionFormStepEnum.MANDATORY_FIELDS]: {
    title: 'Mandatory Details',
    subtitle: 'necessary details to provide with the compatible ERP plugin',
    iconStart: <WarningCircleIcon />,
  },
  [ConnectionFormStepEnum.DEV_FIELDS]: {
    title: (
      <Stack className={Styles['gap-2']}>
        <Label size='md' weight='semibold' text='Add Dev Environment Details' className={Styles['gray-text-600']} />
        <Label size='md' text='(Optional)' className={Styles['gray-text-500']} />
      </Stack>
    ),
    // subtitle: 'in case of ‘XYZ’, kindly opt to add these',
    iconStart: <CodeIcon />,
  },
  [ConnectionFormStepEnum.QA_FIELDS]: {
    title: (
      <Stack className={Styles['gap-2']}>
        <Label size='md' weight='semibold' text='Add QA Environment Details' className={Styles['gray-text-600']} />
        <Label size='md' text='(Optional)' className={Styles['gray-text-600']} />
      </Stack>
    ),
    // subtitle: 'in case of ‘XYZ’, kindly opt to add these',
    iconStart: <CodeIcon />,
  },
};

export enum CONNECTIONS_FORM_ID {
  MANDATORY = 'mandatoryDetails',
  DEV_ERP_CONNECTION = 'devErpConnectionDetails',
  DEV_ERP_LOGIN = 'devErpLoginDetails',
  DEV_MIDDLEWARE = 'devMiddlewareDetails',
  DEV_ADDITIONAL = 'devAdditionalDetails',
  DEV_VPN = 'devVpnDetails',
}

export enum CONNECTIONS_MANDATORY_FORM_FIELDS {
  NAME = 'erpName',
  BASIS_VERSION = 'connectionDetails.versionDetails.basisVersion',
  ABA_VERSION = 'connectionDetails.versionDetails.abaVersion',
}

export enum CONNECTIONS_DEV_FORM_FIELDS {
  SERVER = 'connectionDetails.devConnectionDetails.applicationDetails.server',
  INSTANCE = 'connectionDetails.devConnectionDetails.applicationDetails.instanceNumber',
  SYSTEM_ID = 'connectionDetails.devConnectionDetails.applicationDetails.systemId',
  SAP_ROUTER = 'connectionDetails.devConnectionDetails.applicationDetails.routerString',

  VPN_NAME = 'connectionDetails.devConnectionDetails.vpnDetails.name',
  VPN_HOST = 'connectionDetails.devConnectionDetails.vpnDetails.host',
  VPN_PORT = 'connectionDetails.devConnectionDetails.vpnDetails.port',
  VPN_USER_NAME = 'connectionDetails.devConnectionDetails.vpnDetails.username',
  VPN_PASSWORD = 'connectionDetails.devConnectionDetails.vpnDetails.password',
  VPN_PIN = 'connectionDetails.devConnectionDetails.vpnDetails.pin',
  ADDITIONAL_VPN_FIELD_1 = 'connectionDetails.devConnectionDetails.vpnDetails.additionalDetails.0',
  ADDITIONAL_VPN_FIELD_2 = 'connectionDetails.devConnectionDetails.vpnDetails.additionalDetails.1',
  ADDITIONAL_VPN_FIELD_3 = 'connectionDetails.devConnectionDetails.vpnDetails.additionalDetails.2',

  LOGIN_USER_NAME = 'connectionDetails.devConnectionDetails.loginDetails.username',
  LOGIN_PASSWORD = 'connectionDetails.devConnectionDetails.loginDetails.password',
  CLIENT_CODE = 'connectionDetails.devConnectionDetails.loginDetails.clientCode',

  MIDDLEWARE_NAME = 'connectionDetails.devConnectionDetails.middlewareDetails.name',
  MIDDLEWARE_USER_NAME = 'connectionDetails.devConnectionDetails.middlewareDetails.username',
  MIDDLEWARE_PASSWORD = 'connectionDetails.devConnectionDetails.middlewareDetails.password',
}

export enum CONNECTIONS_QA_FORM_FIELDS {
  SERVER = 'connectionDetails.qualityConnectionDetails.applicationDetails.server',
  INSTANCE = 'connectionDetails.qualityConnectionDetails.applicationDetails.instanceNumber',
  SYSTEM_ID = 'connectionDetails.qualityConnectionDetails.applicationDetails.systemId',
  SAP_ROUTER = 'connectionDetails.qualityConnectionDetails.applicationDetails.routerString',

  VPN_NAME = 'connectionDetails.qualityConnectionDetails.vpnDetails.name',
  VPN_HOST = 'connectionDetails.qualityConnectionDetails.vpnDetails.host',
  VPN_PORT = 'connectionDetails.qualityConnectionDetails.vpnDetails.port',
  VPN_USER_NAME = 'connectionDetails.qualityConnectionDetails.vpnDetails.username',
  VPN_PASSWORD = 'connectionDetails.qualityConnectionDetails.vpnDetails.password',
  VPN_PIN = 'connectionDetails.qualityConnectionDetails.vpnDetails.pin',
  ADDITIONAL_VPN_FIELD_1 = 'connectionDetails.qualityConnectionDetails.vpnDetails.additionalDetails.0',
  ADDITIONAL_VPN_FIELD_2 = 'connectionDetails.qualityConnectionDetails.vpnDetails.additionalDetails.1',
  ADDITIONAL_VPN_FIELD_3 = 'connectionDetails.qualityConnectionDetails.vpnDetails.additionalDetails.2',

  LOGIN_USER_NAME = 'connectionDetails.qualityConnectionDetails.LoginDetails.username',
  LOGIN_PASSWORD = 'connectionDetails.qualityConnectionDetails.loginDetails.password',
  CLIENT_CODE = 'connectionDetails.qualityConnectionDetails.loginDetails.clientCode',

  MIDDLEWARE_NAME = 'connectionDetails.qualityConnectionDetails.MiddlewareDetails.name',
  MIDDLEWARE_USER_NAME = 'connectionDetails.qualityConnectionDetails.MiddlewareDetails.username',
  MIDDLEWARE_PASSWORD = 'connectionDetails.qualityConnectionDetails.MiddlewareDetails.password',
}

export const requiredValidation = {
  rule: ValidationRuleEnum.REQUIRED,
  value: '',
};

export const stringWithoutSpecialCharsValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: '^[a-zA-Z0-9]+( [a-zA-Z0-9]+)*$', // Validating for alphanumeric characters
  message: 'Special characters are not allowed',
};

export const ipValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: hostNameAndIpRegexString,
  message: 'Invalid IP',
};

export const ipAndHostValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: hostNameAndIpRegexString,
  message: 'Invalid IP or Hostname',
};

export const numberValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: numberRegexString,
  message: 'Invalid Instance Number',
};

export const abaVersionValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: '^[a-zA-Z0-9]{2}[a-zA-Z]$', // Validating for three characters where first two are alphabets
  message: 'Invalid ABA Version',
};

export const systemIdValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: '^.{3}$', // Validating for three characters
  message: 'Invalid System ID',
};

export const clientCodeValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: '^[0-9]{3}$', // Validating for three digits
  message: 'Invalid Client Code',
};

export const instanceNumberValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: '^[0-9]{2}$', // Validating for two digits
  message: 'Invalid Instance Number',
};

export const sapRouterValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: '^.{0,20}$', // Validating for a maximum of 20 characters
  message: 'Invalid SAP Router',
};

export const basisVersionValidation = {
  rule: ValidationRuleEnum.PATTERN,
  value: '^[0-9]{3}$', // Validating for three digits
  message: 'Invalid Version',
};

export const mandatoryFieldNames = [
  CONNECTIONS_MANDATORY_FORM_FIELDS.NAME,
  CONNECTIONS_MANDATORY_FORM_FIELDS.BASIS_VERSION,
  CONNECTIONS_MANDATORY_FORM_FIELDS.ABA_VERSION,
];

export const getMandatoryConnectionFieldsConfig = ({
  isUpdateMode,
}: GetMandatoryFieldsConfigProps): FromBuilderGroupConfigType[] => {
  return [
    {
      groupId: CONNECTIONS_FORM_ID.MANDATORY,
      groupName: '',
      fieldConfig: [
        {
          id: `${CONNECTIONS_MANDATORY_FORM_FIELDS.NAME}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.MANDATORY,
          label: 'ERP Label Name',
          validations: [requiredValidation],
        },
        {
          id: CONNECTIONS_MANDATORY_FORM_FIELDS.NAME,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.MANDATORY,
          flexGrow: '2',
          label: 'Enter Label Name (Ex: ERP1)',
          validations: [stringWithoutSpecialCharsValidation],
        },
        {
          id: `${CONNECTIONS_MANDATORY_FORM_FIELDS.BASIS_VERSION}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.MANDATORY,
          label: 'ERP Component Version BASIS',
          validations: [requiredValidation],
        },
        {
          id: CONNECTIONS_MANDATORY_FORM_FIELDS.BASIS_VERSION,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.MANDATORY,
          flexGrow: '2',
          label: 'Enter Basis Version (Ex: 123)',
          disabled: isUpdateMode,
          validations: [basisVersionValidation],
        },
        {
          id: `${CONNECTIONS_MANDATORY_FORM_FIELDS.ABA_VERSION}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.MANDATORY,
          label: 'ERP Component Version ABA',
          validations: [requiredValidation],
        },
        {
          id: CONNECTIONS_MANDATORY_FORM_FIELDS.ABA_VERSION,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.MANDATORY,
          flexGrow: '2',
          label: 'Enter ABA Version (Ex: 12B)',
          disabled: isUpdateMode,
          validations: [abaVersionValidation],
        },
      ],
    },
  ];
};

export const getDevConnectionFieldsConfig = ({
  vpnName = '',
}: GetConnectionConfigProps): FromBuilderGroupConfigType[] => {
  return [
    {
      groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
      groupName: 'ERP Connection Details',
      fieldConfig: [
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.SERVER}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'Application Server',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.SERVER,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [ipValidation],
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.INSTANCE}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'Instance Number',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.INSTANCE,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [instanceNumberValidation],
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.SYSTEM_ID}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'System ID',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.SYSTEM_ID,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [systemIdValidation],
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.SAP_ROUTER}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'SAP Router',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.SAP_ROUTER,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [sapRouterValidation],
        },
      ],
    },
    {
      groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
      groupName: 'ERP Login Details',
      fieldConfig: [
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.CLIENT_CODE}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          label: 'Client Code',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.CLIENT_CODE,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          flexGrow: '2',
          validations: [clientCodeValidation],
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.LOGIN_USER_NAME}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          label: 'User Name',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.LOGIN_USER_NAME,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.LOGIN_PASSWORD}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          label: 'Password',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.LOGIN_PASSWORD,
          type: FormBuilderFieldType.Password,
          inputType: 'password',
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          flexGrow: '2',
        },
      ],
    },
    {
      groupId: CONNECTIONS_FORM_ID.DEV_VPN,
      groupName: 'VPN Details',
      fieldConfig: [
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.VPN_NAME}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Software Name',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.VPN_NAME,
          type: FormBuilderFieldType.Select,
          label: 'Select VPN Software',
          options: VPN_SOFTWARE_OPTIONS,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
        ...(vpnName === 'Other'
          ? [
              {
                id: `${CONNECTIONS_DEV_FORM_FIELDS.VPN_NAME}_text_label`,
                type: FormBuilderFieldType.CUSTOM,
                groupId: CONNECTIONS_FORM_ID.DEV_VPN,
                label: '',
              },
              {
                id: CONNECTIONS_DEV_FORM_FIELDS.VPN_NAME,
                type: FormBuilderFieldType.Text,
                groupId: CONNECTIONS_FORM_ID.DEV_VPN,
                flexGrow: '2',
                validations: [stringWithoutSpecialCharsValidation],
              },
            ]
          : []),
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.VPN_HOST}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Host',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.VPN_HOST,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
          validations: [ipAndHostValidation],
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.VPN_PORT}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Port',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.VPN_PORT,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
          validations: [numberValidation],
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.VPN_USER_NAME}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN User Name',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.VPN_USER_NAME,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.VPN_PASSWORD}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Password',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.VPN_PASSWORD,
          type: FormBuilderFieldType.Password,
          inputType: 'password',
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_DEV_FORM_FIELDS.VPN_PIN}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN PIN',
        },
        {
          id: CONNECTIONS_DEV_FORM_FIELDS.VPN_PIN,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
      ],
    },
  ];
};

export enum ADDITIONAL_FIELD {
  label = 'label',
  value = 'value',
}

export const devAdditionalFieldsConfig: FromBuilderGroupConfigType[] = [
  {
    groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
    groupName: 'Additional Details',
    fieldConfig: [
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.label}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Name',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.label}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.value}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Value',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.value}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.label}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Name',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.label}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.value}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Value',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.value}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.label}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Name',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.label}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.value}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Value',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.value}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
    ],
  },
];

export const devMiddlewaresConfig: FromBuilderGroupConfigType[] = [
  {
    groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
    groupName: 'Middleware Details',
    fieldConfig: [
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.MIDDLEWARE_NAME}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_VPN,
        label: 'Middleware Name',
      },
      {
        id: CONNECTIONS_DEV_FORM_FIELDS.MIDDLEWARE_NAME,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_VPN,
        flexGrow: '2',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.MIDDLEWARE_USER_NAME}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        label: 'User Name',
      },
      {
        id: CONNECTIONS_DEV_FORM_FIELDS.MIDDLEWARE_USER_NAME,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        flexGrow: '2',
      },
      {
        id: `${CONNECTIONS_DEV_FORM_FIELDS.MIDDLEWARE_PASSWORD}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        label: 'Password',
      },
      {
        id: CONNECTIONS_DEV_FORM_FIELDS.MIDDLEWARE_PASSWORD,
        type: FormBuilderFieldType.Password,
        inputType: 'password',
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        flexGrow: '2',
      },
    ],
  },
];

export const getQaConnectionFieldsConfig = ({
  vpnName = '',
}: GetConnectionConfigProps): FromBuilderGroupConfigType[] => {
  return [
    {
      groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
      groupName: 'ERP Connection Details',
      fieldConfig: [
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.SERVER}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'Application Server',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.SERVER,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [ipValidation],
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.INSTANCE}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'Instance Number',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.INSTANCE,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [instanceNumberValidation],
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.SYSTEM_ID}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'System ID',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.SYSTEM_ID,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [systemIdValidation],
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.SAP_ROUTER}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'SAP Router',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.SAP_ROUTER,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
          validations: [sapRouterValidation],
        },
      ],
    },
    {
      groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
      groupName: 'ERP Login Details',
      fieldConfig: [
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.CLIENT_CODE}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          label: 'Client Code',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.CLIENT_CODE,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          flexGrow: '2',
          validations: [clientCodeValidation],
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.LOGIN_USER_NAME}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          label: 'User Name',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.LOGIN_USER_NAME,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.LOGIN_PASSWORD}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          label: 'Password',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.LOGIN_PASSWORD,
          type: FormBuilderFieldType.Password,
          inputType: 'password',
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_LOGIN,
          flexGrow: '2',
        },
      ],
    },
    {
      groupId: CONNECTIONS_FORM_ID.DEV_VPN,
      groupName: 'VPN Details',
      fieldConfig: [
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.VPN_NAME}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Software Name',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.VPN_NAME,
          type: FormBuilderFieldType.Select,
          label: 'Select VPN Software',
          options: VPN_SOFTWARE_OPTIONS,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
        ...(vpnName === 'Other'
          ? [
              {
                id: `${CONNECTIONS_QA_FORM_FIELDS.VPN_NAME}_text_label`,
                type: FormBuilderFieldType.CUSTOM,
                groupId: CONNECTIONS_FORM_ID.DEV_VPN,
                label: '',
              },
              {
                id: CONNECTIONS_QA_FORM_FIELDS.VPN_NAME,
                type: FormBuilderFieldType.Text,
                groupId: CONNECTIONS_FORM_ID.DEV_VPN,
                flexGrow: '2',
              },
            ]
          : []),
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.VPN_HOST}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Host',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.VPN_HOST,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
          validations: [ipAndHostValidation],
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.VPN_PORT}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Port',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.VPN_PORT,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
          validations: [numberValidation],
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.VPN_USER_NAME}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN User Name',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.VPN_USER_NAME,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.VPN_PASSWORD}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN Password',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.VPN_PASSWORD,
          type: FormBuilderFieldType.Password,
          inputType: 'password',
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_QA_FORM_FIELDS.VPN_PIN}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          label: 'VPN PIN',
        },
        {
          id: CONNECTIONS_QA_FORM_FIELDS.VPN_PIN,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_VPN,
          flexGrow: '2',
        },
      ],
    },
  ];
};
export const qaAdditionalFieldsConfig: FromBuilderGroupConfigType[] = [
  {
    groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
    groupName: 'Additional Details',
    fieldConfig: [
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.label}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Name',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.label}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.value}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Value',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_1}.${ADDITIONAL_FIELD.value}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.label}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Name',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.label}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.value}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Value',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_2}.${ADDITIONAL_FIELD.value}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.label}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Name',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.label}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.value}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        label: 'Field Value',
        flexGrow: '0.5',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.ADDITIONAL_VPN_FIELD_3}.${ADDITIONAL_FIELD.value}`,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_ADDITIONAL,
        flexGrow: '1',
      },
    ],
  },
];

export const qaMiddlewaresConfig: FromBuilderGroupConfigType[] = [
  {
    groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
    groupName: 'Middleware Details',
    fieldConfig: [
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.MIDDLEWARE_NAME}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_VPN,
        label: 'Middleware Name',
      },
      {
        id: CONNECTIONS_QA_FORM_FIELDS.MIDDLEWARE_NAME,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_VPN,
        flexGrow: '2',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.MIDDLEWARE_USER_NAME}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        label: 'User Name',
      },
      {
        id: CONNECTIONS_QA_FORM_FIELDS.MIDDLEWARE_USER_NAME,
        type: FormBuilderFieldType.Text,
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        flexGrow: '2',
      },
      {
        id: `${CONNECTIONS_QA_FORM_FIELDS.MIDDLEWARE_PASSWORD}_label`,
        type: FormBuilderFieldType.CUSTOM,
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        label: 'Password',
      },
      {
        id: CONNECTIONS_QA_FORM_FIELDS.MIDDLEWARE_PASSWORD,
        type: FormBuilderFieldType.Password,
        inputType: 'password',
        groupId: CONNECTIONS_FORM_ID.DEV_MIDDLEWARE,
        flexGrow: '2',
      },
    ],
  },
];
