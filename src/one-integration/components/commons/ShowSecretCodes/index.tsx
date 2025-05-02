import React from 'react';
// components
import { Grid, Label, Stack, StackDirection, Button, If } from '@cleartax/mint';
import { LockFillIcon, CopyFillIcon } from '@cleartax/icons';
// types
import { ShowSecretCodesProps } from './types';
// styles
import * as Styles from './ShowSecretCodes.module.scss';

const ShowSecretCodes: React.FC<ShowSecretCodesProps> = ({ title, subTitle, secretCode, purposeText }) => {
  return (
    <Grid container className={Styles['secrets-container']}>
      <Grid xs={4}>
        <Stack className={Styles['descriptions']}>
          <Label
            size='md'
            text={<LockFillIcon className={Styles['lock-icon']} />}
            className={Styles['lock-icon-container']}
          />
          <Label size='md' text={title} />
        </Stack>
        <If condition={!!subTitle}>{subTitle}</If>
      </Grid>
      <Grid xs={8}>
        <Stack direction={StackDirection.TopDown} className={Styles['secret-content-container']}>
          <Stack className={Styles['secret-content']}>
            <Label size='sm' weight='semibold' text={secretCode} />
            <Button hierarchy='text-primary'>
              <Stack>
                <CopyFillIcon className={Styles['copy-icon']} />
                Copy
              </Stack>
            </Button>
          </Stack>
          <If condition={!!purposeText}>
            <Label size='sm' text={purposeText} className={Styles['yellow-banner-text']} />
          </If>
        </Stack>
      </Grid>
    </Grid>
  );
};

export default ShowSecretCodes;
