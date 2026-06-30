import { useCallback, useEffect, useState } from "react";

const readStoredValue = (key, initialValue) => {
  if (typeof window === "undefined") return initialValue;

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  } catch {
    return initialValue;
  }
};

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStoredValue(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Browsers can block storage in private modes; the UI should still work in memory.
    }
  }, [key, value]);

  const updateValue = useCallback((nextValue) => {
    setValue((currentValue) =>
      typeof nextValue === "function" ? nextValue(currentValue) : nextValue,
    );
  }, []);

  return [value, updateValue];
}
