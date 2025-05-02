import React from 'react';

// components
import { If, Label, Stack } from '@cleartax/mint';

// types
import { FormLabelProps } from '../types';

// styles
import * as Styles from '../SetUpScheduler.module.scss';

const FormLabel: React.FC<FormLabelProps> = ({ title, subTitle, isRequiredType = false }) => {
  return (
    <>
      <Stack>
        <Label size='md' text={title} className={Styles['title']} weight='bold' />
        <If condition={isRequiredType}>
          <Label className={Styles['required-label']} size={'sm'} text='*' />
        </If>
      </Stack>
      <If condition={!!subTitle}>
        <Label size='sm' text={subTitle} className={Styles['sub-title']} />
      </If>
    </>
  );
};

export default FormLabel;
