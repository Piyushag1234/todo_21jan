import React from 'react';

// components
import CustomRowCheckbox from '@/components/ActivityLogs/components/CustomRowCheckbox/CustomRowCheckbox';

// styles
import * as CustomRendererStyles from '@/components/ActivityLogs/components/CustomRenderer/CustomRenderer.module.scss';

export const handleCustomRowCheckboxRender = (
  info: any,
  handleCustomRowCheckboxClickCallback: (e: React.ChangeEvent<HTMLInputElement>, info: any) => void,
): JSX.Element | null => {
  const isParentRequestRow = info?.original?.subRows?.length > 0;
  return isParentRequestRow ? (
    <div className={CustomRendererStyles['custom-row-checkbox-container']}>
      <CustomRowCheckbox
        checked={info.getIsSelected()}
        disabled={false}
        indeterminate={info.getIsSomeSelected()}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleCustomRowCheckboxClickCallback(e, info)}
        className={'custom-row-checkbox'}
      />
    </div>
  ) : (
    <div
      className={`${CustomRendererStyles['custom-row-checkbox-container']} ${CustomRendererStyles['custom-cell-no-checkbox']}`}
    >
      &nbsp;
    </div>
  );
};
