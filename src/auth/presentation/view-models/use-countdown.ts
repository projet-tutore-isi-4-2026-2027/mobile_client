import { useEffect, useState } from 'react';

/** Compte à rebours en secondes (délai avant de pouvoir renvoyer un code). */
export const useCountdown = (initialSeconds: number) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  return { secondsLeft, restart: setSecondsLeft };
};

/** Délai côté téléphone entre deux envois de code (le serveur plafonne à 3 codes en 10 minutes). */
export const RESEND_DELAY_SECONDS = 60;
