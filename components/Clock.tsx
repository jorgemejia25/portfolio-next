'use client';

import { useSyncExternalStore } from 'react';

const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', hour: '2-digit', minute: '2-digit', hour12: false });

function subscribe(fn: () => void) {
  const id = setInterval(fn, 15_000);
  return () => clearInterval(id);
}

/** Local time in Guatemala City, refreshed every 15 seconds. */
export function Clock() {
  const now = useSyncExternalStore(subscribe, () => fmt.format(Date.now()), () => '--:--');
  return <time className="meta tnum" suppressHydrationWarning>{now}</time>;
}
