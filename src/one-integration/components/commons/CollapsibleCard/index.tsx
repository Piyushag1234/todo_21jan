import React, { useState } from 'react';
import cn from 'classnames';
// components
import { Avatar, Button, If, Stack, StackDirection, Text, Unless } from '@cleartax/mint';
import { CaretDownSimpleIcon, XIcon } from '@cleartax/icons';
// types
import { CollapsibleCardProps } from './type';
// styles
import * as Styles from './CollapsibleCard.module.scss';

const CollapsibleCard: React.FC<CollapsibleCardProps> = ({
  headerConfig,
  children,
  defaultOpen = false,
  dashedBorder = false,
  isCollapsible = true,
}) => {
  const { title = '', subtitle = '', iconStart, iconEnd } = headerConfig;
  const [isOpen, setOpen] = useState(defaultOpen);

  const toggleState = (): void => {
    setOpen(!isOpen);
  };

  const FormCardStyles = cn({
    [Styles['form-card']]: true,
    [Styles['form-card-opened']]: dashedBorder && !isOpen,
  });

  const HeaderIconStyles = cn({
    [Styles['expand-button']]: true,
    [Styles['expand-button-opened']]: isOpen,
  });

  const HeaderSectionStyles = cn({
    [Styles['header-section']]: true,
    [Styles['header-section-opened']]: isOpen,
    [Styles['header-section-no-children']]: !children,
  });

  return (
    <Stack direction={StackDirection.TopDown} className={FormCardStyles}>
      <Stack className={HeaderSectionStyles}>
        <Stack className={Styles['header-section-description']}>
          <If condition={!!iconStart}>
            <Avatar className={HeaderIconStyles}>{iconStart}</Avatar>
          </If>
          <Stack direction={StackDirection.TopDown}>
            <Text className={Styles['form-card-title']}>{title}</Text>
            <If condition={!!subtitle}>
              <Text className={Styles['subtitle-text']}>{subtitle}</Text>
            </If>
          </Stack>
        </Stack>
        <Stack>
          <If condition={!!iconEnd}>{iconEnd}</If>
          <If condition={isCollapsible}>
            <Button hierarchy='text-tertiary' onClick={toggleState}>
              <>
                <If condition={isOpen}>
                  <XIcon width='1rem' height='1rem' />
                </If>
                <Unless condition={isOpen}>
                  <CaretDownSimpleIcon width='1rem' height='1rem' />
                </Unless>
              </>
            </Button>
          </If>
        </Stack>
      </Stack>
      <If condition={isOpen && !!children}>{children}</If>
    </Stack>
  );
};

export default CollapsibleCard;
