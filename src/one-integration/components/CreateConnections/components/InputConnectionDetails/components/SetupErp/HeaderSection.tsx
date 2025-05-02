import React from 'react';
import cn from 'classnames';

// components
import { Stack, StackDirection, Label, If, Unless } from '@cleartax/mint';

import * as Styles from './SetupErp.module.scss';

const HeaderSection: React.FC<{ headerIcon?: JSX.Element; title: string; subTitle?: string; url?: string }> = ({
  headerIcon,
  title,
  subTitle,
  url,
}) => {
  const openUrl = () => {
    window.open(url, '_blank');
  };

  const URLStyles = cn(Styles['black-700-text'], Styles['help-url']);

  return (
    <Stack className={Styles['header-section']}>
      {headerIcon}
      <If condition={!!subTitle}>
        <Stack direction={StackDirection.TopDown}>
          <Label size='sm' weight='semibold' className={Styles['gray-500-text']} text={title} />
          <span>
            <Label size='sm' className={Styles['gray-500-text']} text={`${subTitle}, `} />
            <If condition={!!url}>
              <Label size='sm' className={URLStyles} text={'here'} onClick={openUrl} />
            </If>
          </span>
        </Stack>
      </If>
      <Unless condition={!!subTitle}>
        <span>
          <Label size='sm' weight='semibold' className={Styles['gray-500-text']} text={title} />
          <If condition={!!url}>
            <Label size='sm' className={URLStyles} text={'here'} onClick={openUrl} />
          </If>
        </span>
      </Unless>
    </Stack>
  );
};

export default HeaderSection;
