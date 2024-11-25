import { Button, ReactTooltip, Tooltip } from '@cleartax/mint';
import React, { useMemo } from 'react';
import * as MatchCaseStyles from './MatchCase.module.scss';
import { generateUniqueId } from 'containers/ClearDataBrowser/utils/generateUniqueId';
interface MatchCaseProps {
  matchCase: boolean;
  onToggle: () => void;
}

const MatchCase: React.FC<MatchCaseProps> = ({ matchCase, onToggle }) => {
  const tooltipId = useMemo(() => generateUniqueId(), []);
  return (
    <>
      <ReactTooltip
        effect='solid'
        id={tooltipId}
        border
        place={'bottom'}
        type={'dark'}
        getContent={() =>
          matchCase ? 'Match case ON: "Filter is case-sensitive."' : 'Match case OFF: "Filter is not case-sensitive."'
        }
      ></ReactTooltip>
      <span data-tip data-for={tooltipId}>
        <Button
          className={MatchCaseStyles['match-case-button']}
          size={'xs'}
          hierarchy={matchCase ? 'filled-primary' : 'outlined-primary'}
          onClick={onToggle}
        >
          Aa
        </Button>
      </span>
    </>
  );
};
export default React.memo(MatchCase);
