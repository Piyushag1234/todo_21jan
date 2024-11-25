import React, { useMemo } from 'react';

import { Banner, BannerPropsType, BannerStatus } from '@cleartax/mint';
import { useSmartFilterState } from 'containers/HarvesterSummaryTable/context/SmartFilterContext';
import { AuditIcon, ChecksDuotoneIcon, GreenTickIcon, WarningCircleIcon } from '@cleartax/icons';
import * as Styles from './Style.module.scss';
import { MagicWand01LBodytextIcon } from '@cleartax/ct-icons';

/**
 * Note: @abhinavkumar75 Todo - Move this config to ingestion config
 */
const getBannerProps = (filterType: string | undefined): BannerPropsType | undefined => {
  switch (filterType) {
    case 'WARNING_STATE':
      return {
        status: BannerStatus.Warning,
        text: `We've identified validation issues in your deductions. Download deductions, correct issues and re-import the excel file.`,
        icon: <WarningCircleIcon className={Styles['info-text-yellow']} height='1.25rem' width='1.25rem' />,
      };
    case 'NON_FILEABLE':
      return {
        status: BannerStatus.Failure,
        text: "We've identified deductions (credits, reversals) with negative entries. Download deductions, tag the invoice reference ids and re-import file to perform net offs",
        icon: <AuditIcon colorProfile='#d92d20' height='1.25rem' width='1.25rem' />,
      };
    case 'READY_FOR_FILING':
      return {
        status: BannerStatus.Success,
        text: "These deductions are ready to file. Click on 'Push Data to Forms' to send these data to Forms (26Q/ 27Q)",
        icon: <GreenTickIcon />,
      };
    case 'PUSHED_TO_FILING':
      return {
        status: BannerStatus.InProgress,
        text: 'This data has been pushed to Forms. You can proceed with challan payment and returns filing. ',
        icon: <ChecksDuotoneIcon className={Styles['info-text-blue']} height='1.25rem' width='1.25rem' />,
      };
    case 'CORRECTION_NEEDED':
      return {
        status: BannerStatus.Failure,
        text: 'These already filed deductions are modified. You need to file correction returns. ',
        icon: <WarningCircleIcon className={Styles['info-text-red']} height='1.25rem' width='1.25rem' />,
      };
    case 'NET_OFF_DEDUCTIONS':
      return {
        status: BannerStatus.Neutral,
        text: 'These negative entry deductions (credits, reversals) are already net off against the invoice deduction entries. No action required. ',
        icon: <ChecksDuotoneIcon className={Styles['info-text-gray']} height='1.25rem' width='1.25rem' />,
      };
    case 'FILED':
      return {
        status: BannerStatus.Neutral,
        text: 'These deductions are already filed. No action required. ',
        icon: <ChecksDuotoneIcon className={Styles['info-text-gray']} height='1.25rem' width='1.25rem' />,
      };
    default:
      return {
        status: BannerStatus.All,
        text: `We've imported TDS payable deductions from your ERP automatically. `,
        icon: <MagicWand01LBodytextIcon className={Styles['info-text-gray']} height='1.25rem' width='1.25rem' />,
      };
  }
};

const BannerComponent: React.FC = () => {
  const { smartFilterState } = useSmartFilterState();
  const filterType = smartFilterState?.recordStatus?.values?.[0];
  const bannerProps = useMemo(() => getBannerProps(filterType), [filterType]);

  if (!bannerProps) return null;

  return (
    <div>
      <Banner {...bannerProps} />
    </div>
  );
};

export default React.memo(BannerComponent);
