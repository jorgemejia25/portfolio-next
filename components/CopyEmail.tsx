'use client';

import { useRef, useState } from 'react';
import { Icon } from './Icon';

type State = 'idle' | 'copied' | 'failed';

/** Copies the address. If the clipboard is blocked, it says so and leaves the address selectable. */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [state, setState] = useState<State>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
    timer.current = setTimeout(() => setState('idle'), 2400);
  }

  return (
    <button type="button" className={`btn btn-ghost${className ? ` ${className}` : ''}`} onClick={copy} data-state={state}>
      <Icon name={state === 'copied' ? 'check' : 'copy'} />
      <span aria-live="polite">
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy blocked, select the address' : 'Copy email'}
      </span>
    </button>
  );
}
