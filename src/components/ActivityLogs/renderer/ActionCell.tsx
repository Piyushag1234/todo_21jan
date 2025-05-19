import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';

// components
import { Stack, StackDirection, Text } from '@cleartax/mint';
import { DotsThreeOutlineVerticalFillIcon } from '@cleartax/icons';
import PortalContent from '@/components/ActivityLogs/renderer/PortalContent';

// types
import { ActionCellProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/renderer/Renderer.module.scss';

const ActionCell: React.FC<ActionCellProps> = ({ actionList }) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownMenuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Add this effect:
  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        dropdownMenuRef.current &&
        !dropdownMenuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const dropdownOptions = () => (
    <div
      ref={dropdownMenuRef}
      className={Styles['dropdown-options-container']}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      {actionList.map((section) => (
        <div key={section.heading} className={Styles['dropdown-section']}>
          <Text size='small' colorClass='text-gray-600' className={Styles['dropdown-heading']}>
            {section.heading}
          </Text>
          {section.actions.map((action) => (
            <div
              key={action.id}
              className={cx(Styles['dropdown-option'], {
                [Styles['disabled-text']]: action.disabled,
              })}
              onClick={(e) => {
                if (action.disabled) return;
                e.preventDefault();
                e.stopPropagation();
                action.onActionClick?.(action.id, () => setIsOpen(false));
              }}
              role='button'
              tabIndex={0}
            >
              {action.icon}
              <Text size='small' colorClass={action.disabled ? 'text-gray-400' : 'text-gray-700'}>
                {action.label}
              </Text>
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <Stack direction={StackDirection.LeftToRight} className={Styles['action-cell-container']}>
      <div
        ref={triggerRef}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
      >
        <DotsThreeOutlineVerticalFillIcon
          height='1rem'
          width='1rem'
          fill={'var(--mint-black-700)'}
          style={{ cursor: 'pointer' }}
        />
        <PortalContent triggerRef={triggerRef} isOpen={isOpen}>
          {dropdownOptions()}
        </PortalContent>
      </div>
    </Stack>
  );
};

export default ActionCell;
