import { useState, useCallback } from 'react';

function useToggle(initialValue = false): [boolean, () => void, (value: boolean) => void] {
  const [enabled, setEnabled] = useState(initialValue);

  // Toggle the boolean value
  const toggle = useCallback(() => {
    setEnabled((prevValue) => !prevValue);
  }, []);

  // Directly set the value (optional)
  const setToggle = useCallback((newValue: boolean) => {
    setEnabled(newValue);
  }, []);

  return [enabled, toggle, setEnabled];
}

export default useToggle;
