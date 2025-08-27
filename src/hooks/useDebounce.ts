import { useState, useEffect } from "react";

function useDebounce(value: string, delay: number = 500) {
  // State to store the debounced value
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timeout to update the debounced value after the specified delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Clear the timeout if the value changes or the component unmounts
    // This ensures that the debounced value is only updated after the delay
    // and prevents multiple timeouts from running simultaneously
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Re-run the effect if value or delay changes

  return debouncedValue;
}

export default useDebounce;
