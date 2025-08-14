import { useCallback, useEffect, useRef, useState } from 'react';

import { readFromStorage, writeToStorage, STORAGE_KEY } from '../utils/localStorage';

export const useSyncedCounter = (initialValue = 0) => {
  const [value, setValue] = useState(() => {
    const stored = readFromStorage();
    return stored?.value ?? Math.max(0, initialValue);
  });

const lastTimestampRef = useRef(readFromStorage()?.timestamp ?? Date.now());

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;

      if (event.newValue === null) {
        if (Date.now() > lastTimestampRef.current) {
          lastTimestampRef.current = Date.now();
          setValue(0);
        }
        return;
      }

      const payload = readFromStorage();
      if (payload && payload?.timestamp > lastTimestampRef.current) {
        lastTimestampRef.current = payload.timestamp;
        setValue(payload.value);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const payload = {
      value: Math.max(0, Math.trunc(value)),
      timestamp: Date.now(),
    };
    lastTimestampRef.current = payload.timestamp;
    writeToStorage(payload);
  }, [value]);

  const increment = useCallback(() => setValue((prev) => prev + 1), []);
  const decrement = useCallback(() => setValue((prev) => Math.max(0, prev - 1)), []);

  return { value, increment, decrement };
};