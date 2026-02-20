import { useCallback, useState } from 'react';

interface UseVoucherDateSelectionProps {
  defaultPostingDate?: [string, string];
}

interface UseVoucherDateSelectionReturn {
  selectedPostingDate: [string, string];
  handlePostingDateChange: (startAndEndDate: [string, string]) => void;
  isActionDisabled: boolean;
}

export const useVoucherDateSelection = ({
  defaultPostingDate,
}: UseVoucherDateSelectionProps): UseVoucherDateSelectionReturn => {
  const [selectedPostingDate, setSelectedPostingDate] = useState<[string, string]>(
    defaultPostingDate ?? ['', ''],
  );

  const handlePostingDateChange = useCallback((startAndEndDate: [string, string]) => {
    setSelectedPostingDate(startAndEndDate);
  }, []);

  const isActionDisabled =
    selectedPostingDate.includes('') ||
    selectedPostingDate[0].length === 0 ||
    selectedPostingDate[1].length === 0;

  return {
    selectedPostingDate,
    handlePostingDateChange,
    isActionDisabled,
  };
};
