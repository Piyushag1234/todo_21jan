import React, { FC, ReactNode, memo } from 'react';
import { ClearTooltip } from '@cleartax/mtsg-ui';
import cn from 'classnames';

//Styles
import * as Styles from './TooltipStyle.module.scss';

export interface TooltipProps {
  /**
   * tooltipText
   * @description this could be used to showing tooltip text
   */

  tooltipText?: string;

  /**
   * openOnClick
   * @description this could be used to showing tooltip on click
   * @default false
   */

  openOnClick?: boolean;

  /**
   * placement
   * @description placement for tooltip
   */

  placement?: 'top' | 'left' | 'right' | 'bottom';

  /**
   * varient for tooltip
   */
  variant?: 'dark' | 'light';

  children?: ReactNode;

  offset?: {
    x: number;
    y: number;
  };
}

const Tooltip: FC<TooltipProps> = ({
  // id = TABLE_CELL_TOOLTIP_ID,
  tooltipText,
  openOnClick = false,
  placement,
  variant = 'dark',
  children,
  offset,
}) => {
  return (
    <ClearTooltip
      position={placement}
      theme={variant}
      offset={offset}
      tooltipChildren={tooltipText}
      disabled={!tooltipText}
      tooltipContainerClass={cn(Styles['generic-tooltip'])}
      openOnclick={openOnClick}
    >
      <div>{children}</div>
    </ClearTooltip>
  );
};

export default memo(Tooltip);
