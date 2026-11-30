const PID_KEY = 'dub_pid';

const newPid = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `pid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/**
 * The player id for the dubrillion game: read from localStorage, or created
 * once and saved so the same id is reused on every visit.
 */
export const dubPid = () => {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(PID_KEY);
  } catch {
    return newPid();
  }
  if (stored) return stored;
  const created = newPid();
  try {
    localStorage.setItem(PID_KEY, created);
  } catch {
    // storage unavailable: play with a fresh id for this visit
  }
  return created;
};
