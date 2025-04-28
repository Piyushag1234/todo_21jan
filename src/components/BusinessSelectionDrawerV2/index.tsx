import { Drawer, DrawerDirections, DrawerSizes, DrawerStates, Overlay, Text } from '@cleartax/mint';
import React from 'react';
import { BusinessSelectorV2 } from '../BusinessSelector';
import * as BusinessSelectionDrawerV2Styles from './BusinessSelectionDrawerV2.module.scss';

export interface BusinessSelectionDrawerV2Props {
  isOpen: boolean;
  onClose: () => void;
  product: string;
  defaultSelectedValues?: {
    returnPeriod?: [string, string];
    gstinNodeIds?: string[];
  };
  onContinue: (selectedData: {
    gstinNodeIds: string[];
    panNodeIds: string[];
    nodeType: string;
    returnPeriod: [string, string];
  }) => void;
}

export const BusinessSelectionDrawerV2: React.FC<BusinessSelectionDrawerV2Props> = ({
  isOpen,
  onClose,
  product,
  defaultSelectedValues,
  onContinue,
}) => {
  return (
    <Overlay>
      <Drawer
        direction={DrawerDirections.rightToLeft}
        drawerState={isOpen ? DrawerStates.Open : DrawerStates.Closed}
        openSize={DrawerSizes.medium}
        collapsedSize={DrawerSizes.closed}
        className={BusinessSelectionDrawerV2Styles['business-drawer-container']}
      >
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Drawer.Header
            hideSupport
            className={BusinessSelectionDrawerV2Styles['business-drawer-header']}
            onClose={onClose}
          >
            <Text size='large' bold='semibold'>
              Select Business
            </Text>
          </Drawer.Header>
          <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
            <BusinessSelectorV2
              product={product}
              defaultSelectedValues={defaultSelectedValues}
              onContinue={onContinue}
            />
          </div>
        </div>
      </Drawer>
    </Overlay>
  );
};
