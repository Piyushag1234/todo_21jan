import React, { useState } from 'react';
// components
import { Label, Stack } from '@cleartax/mint';
import CustomTagField from 'one-integration/components/commons/CustomTagField';
// constants
import { ipRegex } from 'one-integration/constants/regex';
// styles
import * as Styles from '../../InputConnectionDetails.module.scss';

const IpFormField: React.FC = () => {
  const [whitelistedIps, setWhitelistedIps] = useState<Map<string, boolean>>(new Map<string, boolean>());

  const onAddWhitelistedIps = (ip: string, isValid: boolean) => {
    setWhitelistedIps(new Map(whitelistedIps.set(ip, isValid)));
  };

  const validation = (val: string) => {
    return ipRegex.test(val);
  };

  const onRemove = (val: string) => {
    const newMap = new Map(whitelistedIps);
    newMap.delete(val);
    setWhitelistedIps(newMap);
  };
  return (
    <Stack className={Styles['form-field-container']}>
      <Stack className={Styles['form-label-container']}>
        <Label size='sm' className={Styles['label-text']} text='IP whitelisting' />
        <Label className={Styles['required-label']} size={'sm'} text='*' />
      </Stack>
      <Stack className={Styles['field-container']}>
        <CustomTagField
          filedValues={whitelistedIps}
          onAdd={onAddWhitelistedIps}
          checkValidation={validation}
          onRemove={onRemove}
        />
      </Stack>
    </Stack>
  );
};

export default IpFormField;
