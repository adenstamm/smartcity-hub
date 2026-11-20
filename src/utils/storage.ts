// saves app data in the browser so it survives a refresh

const PREFIX = 'smartcity-';

export function load<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(PREFIX + key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // storage blocked, keep going without saving
  }
}

export function clearSaved() {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    // nothing to clear
  }
}