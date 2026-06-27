import { useEffect, useState } from 'react';

export function useEngineerMode() {
  const [engineerMode, setEngineerMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('engineer-mode', engineerMode);
    return () => document.body.classList.remove('engineer-mode');
  }, [engineerMode]);

  return { engineerMode, setEngineerMode };
}
