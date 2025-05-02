import React from 'react';
// components
import { Button, Label, Stack } from '@cleartax/mint';
import { QuestionIcon } from '@cleartax/icons';
// styles
import * as Styles from './SetupErp.module.scss';

const HelpModalTitle: React.FC<{ text: string }> = ({ text }) => {
  return (
    <Stack className={Styles['help-modal-title']}>
      <Button hierarchy='outlined-secondary'>
        <QuestionIcon width='1.25rem' height='1.25rem' />
      </Button>
      <Label size='lg' text={text} />
    </Stack>
  );
};

export default HelpModalTitle;
