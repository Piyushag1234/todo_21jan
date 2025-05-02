import React from 'react';
// components
import { YoutubePlayer, Modal } from '@cleartax/mtsg-ui';
import { HelpModalProps } from './types';
// styles
import * as Styles from './HelpModal.module.scss';

export const HelpModal: React.FC<HelpModalProps> = ({ helpUrl, title, isOpen, onClose }) => {
  return (
    <Modal open={isOpen} onClose={onClose} className={Styles['help-modal-container']}>
      <Modal.Header isDismissable={true} className={Styles['help-modal-header']}>
        <>{title}</>
      </Modal.Header>
      <Modal.Content className={Styles['help-modal-content']}>
        <YoutubePlayer embedPath={helpUrl} width={'100%'} height={'100%'} />
      </Modal.Content>
    </Modal>
  );
};
