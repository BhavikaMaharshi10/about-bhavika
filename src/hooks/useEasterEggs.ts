import { useEffect, useState, useCallback } from 'react';
import { EASTER_EGG_COMMANDS } from '@/constants';

type EasterEggAction = 'terminal' | 'cloud' | 'ai-workflow' | null;

export function useEasterEggs(onTrigger: (action: EasterEggAction) => void) {
  const [buffer, setBuffer] = useState('');

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length !== 1) return;

      const newBuffer = (buffer + e.key).slice(-10);
      setBuffer(newBuffer);

      for (const [command, action] of Object.entries(EASTER_EGG_COMMANDS)) {
        if (newBuffer.endsWith(command)) {
          onTrigger(action as EasterEggAction);
          setBuffer('');
          break;
        }
      }
    },
    [buffer, onTrigger]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
