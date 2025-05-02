import React from 'react';
// components
import { Grid, Button, Label, Stack, TextField, StackDirection } from '@cleartax/mint';
// types
import { ShareDetailsCardProps } from './types';
// styles
import * as Styles from './ShareDetails.module.scss';

const ShareDetailsCard: React.FC<ShareDetailsCardProps> = ({ title, subtitle = '', label, onChange, onShare }) => {
  return (
    <Grid container className={Styles['purple-card']}>
      <Grid xs={4}>
        <Stack direction={StackDirection.TopDown} className={Styles['desc-container']}>
          <Label size='md' weight='semibold' className={Styles['text-color']} text={title} />
          <Label size='sm' className={Styles['text-color']} text={subtitle} />
        </Stack>
      </Grid>
      <Grid xs={8} className={Styles['end-content']}>
        <Stack className={Styles['form-field-container']}>
          <Label size='sm' className={Styles['label-text']} text={label} />
          <TextField onChange={onChange} className={Styles['text-field']} size='sm' />
        </Stack>
        <Button hierarchy='outlined-primary' onClick={onShare}>
          {'Share details'}
        </Button>
      </Grid>
    </Grid>
  );
};

export default ShareDetailsCard;
