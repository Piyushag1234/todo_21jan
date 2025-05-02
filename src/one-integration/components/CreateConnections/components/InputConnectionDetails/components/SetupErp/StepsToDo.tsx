import React, { useMemo } from 'react';
import cn from 'classnames';
import { Button, Label, Stack, StackDirection } from '@cleartax/mint';
import * as Styles from './SetupErp.module.scss';
import { CopyIcon, NumberFourIcon, NumberOneIcon, NumberThreeIcon, NumberTwoIcon } from '@cleartax/icons';
import { getCopiedDetailsToClipboard } from './constants';
import useToastMessage from 'one-integration/hooks/useToastMessage';
import { useCreateConnectionsContext } from 'one-integration/components/CreateConnections/states';
import get from 'lodash/get';
import { useLocationQuery } from '@cleartax/ui-repo';

const StepsToDo: React.FC = () => {
  const {
    createConnectionState: { createdERPConnectionDetails },
  } = useCreateConnectionsContext();
  const { query } = useLocationQuery();
  const { onError, onSuccess } = useToastMessage();

  const copyToClipBoard = async (value: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(value);
        onSuccess('Copied to clipboard');
      } else {
        onError('Failed to copy to clipboard');
      }
    } catch (e) {
      onError('Failed to copy to clipboard');
    }
  };

  const CopyDetailsToClipboard = useMemo(() => {
    return getCopiedDetailsToClipboard({
      erpInstanceId:
        get(createdERPConnectionDetails, 'erpInstanceId', '') || (get(query, 'erpInstanceId', '') as string),
    });
  }, [createdERPConnectionDetails, query]);

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-content']}>
      <Stack className={Styles['card-content']}>
        <Stack direction={StackDirection.TopDown} className={Styles['established-card']}>
          <Stack className={Styles['header-section']}>
            <NumberOneIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />
            <Label
              size='sm'
              weight='semibold'
              className={Styles['gray-500-text']}
              text='Execute tcode /CLR/ZELT_CONFIG'
            />
          </Stack>
          <Stack className={Styles['header-section']}>
            <NumberTwoIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />
            <Label size='sm' weight='semibold' className={Styles['gray-500-text']} text='Copy and fill below details' />
          </Stack>
          <Stack
            direction={StackDirection.TopDown}
            className={cn(Styles['show-secret-token-card'], Styles['copy-card-container'])}
          >
            {CopyDetailsToClipboard.map((point) => (
              <Stack key={point.label} className={Styles['copy-card-texts']}>
                <Label size='sm' className={Styles['gray-500-text']} text={`${point.label}:`} weight='semibold' />
                <Label size='sm' className={Styles['gray-500-text']} text={point.value} />
                <Button hierarchy='text-primary' size='sm' onClick={() => copyToClipBoard(point.value)}>
                  <CopyIcon />
                </Button>
              </Stack>
            ))}
          </Stack>
          <Stack className={Styles['header-section']}>
            <NumberThreeIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />
            <Label size='sm' weight='semibold' className={Styles['gray-500-text']} text='Click on Save' />
          </Stack>
          <Stack className={Styles['header-section']}>
            <NumberFourIcon width='1.25rem' height='1.25rem' className={Styles['gray-500-text']} />
            <Stack direction={StackDirection.TopDown}>
              <Label
                size='sm'
                weight='semibold'
                className={Styles['gray-500-text']}
                text='Run tcode to establish connection between ERP and SAAS'
              />
              <Label
                size='sm'
                className={Styles['gray-500-text']}
                text='Make sure you copy the ‘TCODE’ from PAT File and paste it in ERP to run test'
              />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default StepsToDo;
