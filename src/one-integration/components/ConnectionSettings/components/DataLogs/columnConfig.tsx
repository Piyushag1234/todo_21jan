import get from 'lodash/get';
// components
import {
  MaxColumnProps,
  Stack,
  Tag,
  Text,
  DropdownSelect,
  FormGroup,
  If,
  Unless,
  Spinner,
  Button,
  ReactTooltip,
  Label,
} from '@cleartax/mint';
import { CopySimpleIcon, DownloadIcon, InfoFillIcon } from '@cleartax/icons';
// constants
import { ConnectionStatus } from './constants';
// types
import { DataLogTableColumnConfigProps, StatusDetailsResponse, TableRowData } from './types';
// styles
import * as Styles from './DataLogs.module.scss';
import { getCustomFormattedTimeStamp } from './utils';
import React from 'react';

const getStatusDetails = (status: string): StatusDetailsResponse => {
  switch (status) {
    case ConnectionStatus.FAILED:
      return { variant: 'critical', text: 'FAILED' };
    case ConnectionStatus.COMPLETED:
      return { variant: 'success', text: 'COMPLETED' };
    default:
      return { variant: 'secondary', text: 'IN PROGRESS' };
  }
};
export const getDataLogsTableConfig = ({
  listOfFiles,
  handleListDownload,
  handleDownload,
  copyText,
}: DataLogTableColumnConfigProps): MaxColumnProps<TableRowData>[] => {
  return [
    {
      title: 'ACTIVITY ID',
      width: 400,
      align: 'left',
      dataIndex: 'commandId',
      render(value) {
        return (
          <Stack className={Styles['name-column']}>
            <Button hierarchy='text-primary'>
              <CopySimpleIcon onClick={() => copyText(value)} />
            </Button>
            <Text className={Styles['table-text']}>{value}</Text>
          </Stack>
        );
      },
    },
    {
      title: 'STATUS',
      width: 200,
      align: 'center',
      dataIndex: 'status',
      render(value) {
        const { variant, text } = getStatusDetails(value);
        return (
          <If condition={!!text}>
            <Tag className='flex justify-center' fullWidth variant={variant}>
              {text}
            </Tag>
          </If>
        );
      },
    },
    {
      title: 'COMMAND TYPE',
      width: 200,
      align: 'left',
      dataIndex: 'commandType',
      render(value, record, index) {
        if (!!value) {
          return (
            <Stack className={Styles['command-type-column']}>
              <Text className={Styles['table-text']}>{`${value}`.replace(/_/g, ' ')}</Text>
              <If condition={Object.values(record?.metadata || {}).length > 0}>
                <div data-tip data-for={`commandType-${index}`}>
                  <InfoFillIcon className={Styles['info-icon']} />
                </div>
                <ReactTooltip
                  effect='float'
                  place='bottom'
                  backgroundColor='#FFFFFF'
                  borderColor='#E6E6E6'
                  border
                  multiline
                  id={`commandType-${index}`}
                  className={Styles['tooltip']}
                >
                  {Object.entries(record.metadata || {}).map(([key, value], id) => (
                    <Label key={`${key}_${index}_${id}`} size='sm' text={`${key}: ${value}`} />
                  ))}
                </ReactTooltip>
              </If>
            </Stack>
          );
        }
        return null;
      },
    },
    {
      title: 'CREATED AT',
      width: 200,
      align: 'left',
      dataIndex: 'createdAt',
      render(value) {
        return getCustomFormattedTimeStamp(value);
      },
    },
    {
      title: 'OUTPUT FILES',
      dataIndex: 'commandId',
      width: 200,
      align: 'left',
      className: 'text-center',
      render(value, record) {
        if (get(record, 'status', '') === ConnectionStatus.COMPLETED) {
          return (
            <div className={Styles['wrapper']} onClick={() => handleListDownload(value)}>
              <DropdownSelect defaultValue={'Download Files'} className={Styles['dropdown-container']}>
                {({ onChange }) => (
                  <FormGroup
                    name={'form-group'}
                    label={''}
                    value={'selection'}
                    onChange={(e) => {
                      const val = e.currentTarget.value;
                      onChange(val);
                    }}
                  >
                    <>
                      <If condition={listOfFiles.length > 0}>
                        {listOfFiles.map((val, index) => {
                          return (
                            <div
                              key={index}
                              onClick={() => handleDownload(val.s3Url)}
                              className='flex items-center gap-xx-small cursor-pointer'
                            >
                              <Text className={Styles['table-text']}>
                                <DownloadIcon />
                              </Text>
                              <Text className={Styles['table-text']}>{val.name}</Text>
                            </div>
                          );
                        })}
                      </If>
                      <Unless condition={listOfFiles.length > 0}>
                        <Spinner />
                      </Unless>
                    </>
                  </FormGroup>
                )}
              </DropdownSelect>
            </div>
          );
        }
      },
    },
  ];
};
