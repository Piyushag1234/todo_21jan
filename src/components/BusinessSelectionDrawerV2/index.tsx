import { Drawer, DrawerDirections, DrawerSizes, DrawerStates, Overlay, Text } from '@cleartax/mint';
import React from 'react';
import { BusinessSelectorV2 } from '../BusinessSelector';
import * as styles from './BusinessSelectionDrawerV2.module.scss';

export interface BusinessSelectionDrawerV2Props {
  isOpen: boolean;
  onClose: () => void;
  product: string;
  pageId?: string;
  defaultSelectedValues?: {
    returnPeriod?: [string, string];
    gstinNodeIds?: string[];
    panNodeIds?: string[];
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
  pageId,
  defaultSelectedValues,
  onContinue,
}) => (
  <Overlay>
    <Drawer
      direction={DrawerDirections.rightToLeft}
      drawerState={isOpen ? DrawerStates.Open : DrawerStates.Closed}
      openSize={DrawerSizes.medium}
      collapsedSize={DrawerSizes.closed}
      className={styles['business-drawer-container']}
    >
      <div className={styles['drawer-content-wrapper']}>
        <DrawerHeader onClose={onClose} />
        <DrawerContent
          product={product}
          pageId={pageId}
          defaultSelectedValues={defaultSelectedValues}
          onContinue={onContinue}
        />
      </div>
    </Drawer>
  </Overlay>
);

const DrawerHeader: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <Drawer.Header hideSupport className={styles['business-drawer-header']} onClose={onClose}>
    <Text size='large' bold='semibold'>
      Select Business
    </Text>
  </Drawer.Header>
);

const DrawerContent: React.FC<{
  product: string;
  pageId?: string;
  defaultSelectedValues?: {
    returnPeriod?: [string, string];
    gstinNodeIds?: string[];
    panNodeIds?: string[];
  };
  onContinue: (selectedData: {
    gstinNodeIds: string[];
    panNodeIds: string[];
    nodeType: string;
    returnPeriod: [string, string];
  }) => void;
}> = ({ product, pageId, defaultSelectedValues, onContinue }) => (
  <div className={styles['drawer-content']}>
    <BusinessSelectorV2
      product={product}
      pageId={pageId}
      defaultSelectedValues={defaultSelectedValues}
      onContinue={onContinue}
    />
  </div>
);
