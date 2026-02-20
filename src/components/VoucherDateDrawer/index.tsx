import { Drawer, DrawerDirections, DrawerSizes, DrawerStates, Overlay, Text } from '@cleartax/mint';
import React from 'react';
import { VoucherDateSelector } from '../VoucherDateSelector';
import * as styles from './VoucherDateDrawer.module.scss';

export interface VoucherDateDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPostingDate?: [string, string];
  onContinue: (postingDate: [string, string]) => void;
}

export const VoucherDateDrawer: React.FC<VoucherDateDrawerProps> = ({
  isOpen,
  onClose,
  defaultPostingDate,
  onContinue,
}) => (
  <Overlay>
    <Drawer
      direction={DrawerDirections.rightToLeft}
      drawerState={isOpen ? DrawerStates.Open : DrawerStates.Closed}
      openSize={DrawerSizes.medium}
      collapsedSize={DrawerSizes.closed}
      className={styles['voucher-date-drawer-container']}
    >
      <div className={styles['drawer-content-wrapper']}>
        <DrawerHeader onClose={onClose} />
        <div className={styles['drawer-content']}>
          <VoucherDateSelector
            defaultPostingDate={defaultPostingDate}
            onContinue={onContinue}
          />
        </div>
      </div>
    </Drawer>
  </Overlay>
);

const DrawerHeader: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <Drawer.Header hideSupport className={styles['voucher-date-drawer-header']} onClose={onClose}>
    <Text size='large' bold='semibold'>
      Select Voucher Date
    </Text>
  </Drawer.Header>
);
