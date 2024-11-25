import { Drawer, DrawerDirections, DrawerSizes, DrawerStates, Overlay, Text } from '@cleartax/mint';
import React from 'react';
import { BusinessSelection } from './BusinessSelection';
import * as BusinessSelectionDrawerStyles from './BusinessSelectionDrawerStyles.module.scss';
import { BusinessSelectionProps } from './BusinessSelection/types';

interface BusinessSelectionDrawerProps extends BusinessSelectionProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BusinessSelectionDrawer: React.FC<BusinessSelectionDrawerProps> = ({ isOpen, onClose, ...rest }) => {
  return (
    <Overlay>
      <Drawer
        direction={DrawerDirections.rightToLeft}
        drawerState={isOpen ? DrawerStates.Open : DrawerStates.Closed}
        openSize={DrawerSizes.medium}
        collapsedSize={DrawerSizes.closed}
        className={BusinessSelectionDrawerStyles['business-drawer-container']}
      >
        <>
          <Drawer.Header
            hideSupport
            className={BusinessSelectionDrawerStyles['business-drawer-header']}
            onClose={onClose}
          >
            <Text size='large'>Select Business & Return period</Text>
          </Drawer.Header>
          <BusinessSelection {...rest} />
        </>
      </Drawer>
    </Overlay>
  );
};
