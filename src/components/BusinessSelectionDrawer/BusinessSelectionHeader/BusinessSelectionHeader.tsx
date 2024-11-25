import React from 'react';

// components
import { BuildingsIcon, CalendarBlankDuotoneIcon, ChevronDownIcon } from '@cleartax/icons';
import { Button, ellipsis, If, ReactTooltip, Stack, StackDirection, Text } from '@cleartax/mtsg-ui';

// styles
import Header from 'components/Header/Header';
import { getReturnPeriodInDisplayFormat } from '../utils';
import * as HeaderStyles from './BusinessSelectionHeaderStyles.module.scss';

const GL_STREAM_BUSINESS_SELECTION_HEADER_ID = 'gl_stream-business_selection_header';
const BusinessSelectionHeader: React.FC<{
  openBusinessDrawer: () => void;
  businessName?: string;
  pans: string[];
  monthRange: [string, string];
}> = ({ openBusinessDrawer, pans, monthRange, businessName }) => {
  return (
    <Header
      customComponent={
        <Stack className={HeaderStyles['header-style']}>
          <If condition={Array.isArray(pans) && pans.length > 0}>
            <Stack direction={StackDirection.LeftToRight}>
              <Button
                variant={'text'}
                color={'primary'}
                iconLeft={<BuildingsIcon />}
                iconRight={<ChevronDownIcon />}
                onClick={openBusinessDrawer}
              >
                <>
                  <If condition={pans.length > 1}>
                    <Text size='small'>{'Multiple Gstins'}</Text>
                  </If>
                  <If condition={pans.length === 1}>
                    <div data-tip data-for={GL_STREAM_BUSINESS_SELECTION_HEADER_ID}>
                      <Stack>
                        <If condition={!!businessName}>
                          <Text size='small'>{ellipsis(businessName || '', 8)}</Text>
                        </If>
                        <Text size='small'>{pans?.[0]}</Text>
                      </Stack>
                    </div>
                    <If condition={!!businessName && businessName?.length >= 8}>
                      <ReactTooltip
                        effect='solid'
                        border
                        type={'dark'}
                        id={GL_STREAM_BUSINESS_SELECTION_HEADER_ID}
                        place={'bottom'}
                        getContent={() => businessName}
                      />
                    </If>
                  </If>
                </>
              </Button>
            </Stack>
          </If>
          <Button
            variant={'text'}
            color={'default'}
            iconLeft={<CalendarBlankDuotoneIcon />}
            iconRight={<ChevronDownIcon />}
            onClick={openBusinessDrawer}
          >
            <Text size='small'>
              {`${getReturnPeriodInDisplayFormat(monthRange[0])} -> ${getReturnPeriodInDisplayFormat(monthRange[1])}`}
            </Text>
          </Button>
        </Stack>
      }
    />
  );
};

export default React.memo(BusinessSelectionHeader);
