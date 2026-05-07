import React from 'react';
import moment from 'moment';
import get from 'lodash/get';
// components
import {
  Button,
  // Checkbox,
  If,
  MaxColumnProps,
  Stack,
  Tag,
  Text,
  Unless,
} from '@cleartax/mint';
import { ConnectionHeartIcon } from '@cleartax/icons';
// types
import { ConnectionColumnConfigProps, ConnectionConfigProps } from '../../types';
// styles
import * as Styles from './ConnectionSettingsContainer.module.scss';

export const getConnectionsTableConfig = ({
  handleViewConnection,
  handleViewLogs,
  // handleChange,
  // isAllSelected,
  // handleSelectAll,
  t,
}: ConnectionColumnConfigProps): MaxColumnProps<ConnectionConfigProps>[] => {
  const columns: MaxColumnProps<ConnectionConfigProps>[] = [
    {
      title: t('CONNECTION NAME / INTEGRATION', 'CONNECTION NAME / INTEGRATION'),
      width: 400,
      align: 'left',
      dataIndex: 'erpName',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        const integrationName = get(record, 'integrationName');
        return (
          <>
            <If condition={isHeaderRow}>
              <Stack className={Styles['name-column']}>
                <ConnectionHeartIcon width='1.25rem' height='1.25rem' />
                <Text className={Styles['table-text']}>{value}</Text>
              </Stack>
            </If>
            <Unless condition={isHeaderRow}>
              <div
                className={`${Styles['integration-name-row']} ${
                  get(record, 'isLastIntegration') ? Styles['integration-name-row-last'] : ''
                }`}
              >
                <Text className={Styles['table-text']}>{integrationName || '-'}</Text>
              </div>
            </Unless>
          </>
        );
      },
    },
    {
      title: t('IS ACTIVE', 'IS ACTIVE'),
      width: 200,
      align: 'left',
      dataIndex: 'active',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        const hasIntegrations = !!get(record, 'hasIntegrations');
        return (
          <>
            <If condition={isHeaderRow && !hasIntegrations}>
              <Text className={Styles['table-text']}>-</Text>
            </If>
            <If condition={!isHeaderRow && value}>
              <Tag className='flex justify-center' fullWidth variant='success'>
                {t('ACTIVE', 'ACTIVE')}
              </Tag>
            </If>
            <If condition={!isHeaderRow && !value}>
              <Tag className='flex justify-center' fullWidth variant='critical'>
                {t('NOT ACTIVE', 'NOT ACTIVE')}
              </Tag>
            </If>
          </>
        );
      },
    },
    {
      title: t('STATUS', 'STATUS'),
      width: 200,
      align: 'left',
      dataIndex: 'pingConnectionEstablished',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        return (
          <>
            <If condition={isHeaderRow && value}>
              <Tag className='flex justify-center' fullWidth variant='success'>
                {t('LIVE', 'LIVE')}
              </Tag>
            </If>
            <If condition={isHeaderRow && !value}>
              <Tag className='flex justify-center' fullWidth variant='critical'>
                {t('NO CONNECTION', 'NO CONNECTION')}
              </Tag>
            </If>
          </>
        );
      },
    },
    {
      title: t('CONNECTED ON', 'CONNECTED ON'),
      width: 200,
      align: 'left',
      dataIndex: 'connectedOn',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        const displayValue = isHeaderRow ? value : get(record, 'integrationCreatedAt');
        return (
          <If condition={!!displayValue}>
            <Text className={Styles['table-text']}>
              {moment.utc(displayValue).local().format('DD MMM ‘YY HH:mm:ss')}
            </Text>
          </If>
        );
      },
    },
    {
      title: t('LAST ACTIVITY', 'LAST ACTIVITY'),
      width: 200,
      align: 'left',
      dataIndex: 'lastConnectionTimestamp',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        const displayValue = isHeaderRow ? value : get(record, 'integrationUpdatedAt');
        return (
          <If condition={!!displayValue}>
            <Text className={Styles['table-text']}>
              {moment.utc(displayValue).local().format('DD MMM ‘YY HH:mm:ss')}
            </Text>
          </If>
        );
      },
    },
    {
      title: t('ACTIONS', 'ACTIONS'),
      dataIndex: 'erpInstanceId',
      width: 200,
      align: 'center',
      className: 'text-center',
      render(value, record, index) {
        return (
          <Unless condition={!!get(record, 'isHeaderRow')}>
            <If condition={get(record, 'pingConnectionEstablished', false)}>
              <Stack className={Styles['action-container']}>
                <Button
                  hierarchy='text-primary'
                  onClick={() => handleViewLogs(value, index, get(record, 'integrationId'))}
                >
                  {t('Activity Logs', 'Activity Logs')}
                </Button>
              </Stack>
            </If>
          </Unless>
        );
      },
    },
  ];

  return columns.map((column) => ({
    ...column,
    onCell: (record: ConnectionConfigProps) => ({
      className: get(record, 'isHeaderRow') ? Styles['connection-header-row'] : '',
    }),
  }));
};
