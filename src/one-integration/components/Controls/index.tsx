import React from 'react';
import * as Styles from './controls.module.scss';
import useSave from './hooks/useSave';
import { Button } from '@cleartax/mint';

const Controls = () => {
  const { save } = useSave();
  return (
    <div className={Styles['controls']}>
      <Button onClick={save}>Save</Button>
    </div>
  );
};

export default Controls;
