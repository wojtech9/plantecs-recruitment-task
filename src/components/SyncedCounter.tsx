import React from 'react';

import { useSyncedCounter } from '../hooks/useSyncedCounter';

const SyncedCounter: React.FC = () => {
  const { value, increment, decrement } = useSyncedCounter(0);

  return (
    <div>
      <h1>Counter: {value}</h1>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button type="button" onClick={increment}>+1</button>
        <button type="button" onClick={decrement} disabled={value === 0}>-1</button>
      </div>
    </div>
  );
};

export default React.memo(SyncedCounter);