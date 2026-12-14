import { useEffect, useState } from 'react';

const MINUTE = 60_000;

export function useNow(interval = MINUTE) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), interval);
    return () => clearInterval(timer);
  }, [interval]);
  return now;
}
