import React from 'react';

// components
import { Button, Label, Modal, Stack, StackDirection } from '@cleartax/mint';

// types
import { ConfirmationModalProps } from '../types';

// styles
import * as Styles from '../SetUpScheduler.module.scss';

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ open, onClose, onConfirm }) => {
  return (
    <Modal open={open} onClose={onClose} className={Styles['confirmation-modal']}>
      <Modal.Content>
        <Stack direction={StackDirection.TopDown} className={Styles['content-container']}>
          <Label size='lg' text='Are you sure you want to continue?' />
          <Label size='sm' text='Note: once you save this configuration, "starts on" date cannot be changed.' />
        </Stack>
      </Modal.Content>
      <Modal.Actions className={Styles['action-container']}>
        <Button hierarchy='outlined-primary' onClick={onClose} text=' Cancel' />
        <Button onClick={onConfirm} text='Yes, continue' />
      </Modal.Actions>
    </Modal>
  );
};

export default ConfirmationModal;
