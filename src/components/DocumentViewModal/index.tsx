import React from 'react';

import { OverlayDrawer, Stack, StackDirection, TabPane, Tabs } from '@cleartax/mtsg-ui';
import Header from './Header';

import * as Styles from './DocumentViewModal.module.scss';
import './overrides.scss';

import { ModalProps } from './types';

export const DocumentViewModal: React.FC<ModalProps> = React.memo(
  ({ title, isOpen, onClose, subTitle, fullScreen = false, tabConfig = [], tabIndex }) => {
    if (!isOpen) return null;

    return (
      <OverlayDrawer
        isOpen={isOpen}
        onClose={onClose}
        header={<Header title={title} subTitle={subTitle} />}
        left={fullScreen ? 0 : 64}
      >
        <Stack
          direction={StackDirection.TopDown}
          className={Styles['modal-content']}
          data-popup-root='doc-view-modal'
        >
          <Tabs
            variant='boxed'
            defaultTab={tabIndex}
            containerClassName={Styles['tabs-container']}
            contentClassName={Styles['tabs-content']}
          >
            {tabConfig.map((tab, i: number) => {
              return (
                <TabPane tabId={i} tab={tab.TabTitle} key={tab.key} disabled={tab.disabled}>
                  <div className={Styles['tabs-content']}>{tab.component}</div>
                </TabPane>
              );
            })}
          </Tabs>
        </Stack>
      </OverlayDrawer>
    );
  },
);

DocumentViewModal.displayName = 'DocumentViewModal';

export type { ModalProps, TabConfig, HeaderProps } from './types';
