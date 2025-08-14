import { CounterPayload } from '../types/counter';

export const STORAGE_KEY = 'taskapp_counter_v1';

export const parseCounterPayload = (raw: string | null) => {
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<CounterPayload>;

    if (
      parsed &&
      typeof parsed.value === 'number' &&
      typeof parsed.timestamp === 'number' &&
      parsed.value >= 0 &&
      Number.isFinite(parsed.value) &&
      Number.isFinite(parsed.timestamp)
    ) {
      return {
        value: Math.max(0, Math.trunc(parsed.value)),
        timestamp: parsed.timestamp,
      };
    }

    return null;
  } catch {
    return null;
  }
};

export const readFromStorage = () => {
  try {
    return parseCounterPayload(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

export const writeToStorage = (payload: CounterPayload | null) => {
  try {
    if (payload === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    }
    return true;
  } catch {
    return false;
  }
};