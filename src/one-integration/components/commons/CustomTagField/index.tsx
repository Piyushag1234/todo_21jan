import React, { useCallback, useState } from 'react';
import noop from 'lodash/noop';
// components
import { If, Label, ReactTooltip, Stack, StackDirection, Tag } from '@cleartax/mint';
import { CloseIcon, ErrorIcon } from '@cleartax/icons';
// types
import { CustomTagFieldProps } from './types';
// styles
import * as Styles from './EmailFormField.module.scss';

const CustomTagField: React.FC<CustomTagFieldProps> = ({
  filedValues,
  closable = true,
  placeHolder = '',
  onAdd: addEmail,
  onChange = noop,
  checkValidation,
  onRemove: handleClose = noop,
}) => {
  const [val, setVal] = useState('');

  const handleEndState = useCallback(() => {
    if (val.length > 0) {
      const isValid = checkValidation && checkValidation(val);
      addEmail(val, !!isValid);
      setVal('');
    }
  }, [addEmail, checkValidation, val]);

  const handleKeyPres = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      const isValid = checkValidation && checkValidation(val);
      if (e.key === 'Enter' || (e.keyCode === 32 && !!isValid)) {
        handleEndState();
      }
    },
    [checkValidation, handleEndState, val],
  );

  return (
    <Stack className={Styles['notification-container']}>
      {Array.from(filedValues).map(([key, isValid]) => (
        <Tag key={key} variant={!isValid ? 'critical' : 'primary'} size='sm'>
          <Stack direction={StackDirection.LeftToRight} className={Styles['tag-content']}>
            <If condition={!isValid}>
              <ErrorIcon data-tip data-for='error-email' />
            </If>
            {key}
            <If condition={closable}>
              <CloseIcon height={'18px'} width={'18px'} onClick={() => handleClose(key)} />
            </If>
            <If condition={!isValid}>
              <ReactTooltip
                effect='float'
                place='bottom'
                backgroundColor='#FFFFFF'
                borderColor='#E6E6E6'
                border
                multiline
                id='error-email'
              >
                <Stack direction={StackDirection.TopDown}>
                  <Label size='sm' text='Incorrect format.' className={Styles['tool-tip-center']} />
                  <Label size='sm' text='It won’t be saved after you click done.' />
                </Stack>
              </ReactTooltip>
            </If>
          </Stack>
        </Tag>
      ))}
      <input
        className={Styles['input-tag']}
        value={val}
        placeholder={placeHolder}
        onKeyDown={handleKeyPres}
        onBlur={handleEndState}
        onChange={(e) => {
          if (e.target.value !== ' ') {
            setVal(e.target.value);
            onChange(e.target.value);
          }
        }}
      />
    </Stack>
  );
};

export default CustomTagField;
