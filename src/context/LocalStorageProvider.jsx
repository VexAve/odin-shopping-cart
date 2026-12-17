import { useState, useCallback } from 'react';
import { LocalStorageContext } from '../hooks/useLocalStorage';

function LocalStorageProvider({ children }) {
  const [store, setStore] = useState({});

  const setItem = useCallback((key, valueOrUpdater) => {
    setStore((prevStore) => {
      let currentValue = prevStore[key];
      if (currentValue === undefined) {
        try {
          const saved = window.localStorage.getItem(key);
          currentValue = saved !== null ? JSON.parse(saved) : undefined;
        } catch {
          currentValue = undefined;
        }
      }

      const nextValue =
        typeof valueOrUpdater === 'function'
          ? valueOrUpdater(currentValue)
          : valueOrUpdater;

      try {
        window.localStorage.setItem(key, JSON.stringify(nextValue));
      } catch (error) {
        console.error(`Error saving "${key}" to localStorage:`, error);
      }

      return { ...prevStore, [key]: nextValue };
    });
  }, []);

  return (
    <LocalStorageContext value={{ store, setItem }}>
      {children}
    </LocalStorageContext>
  );
}

export default LocalStorageProvider;