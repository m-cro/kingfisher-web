export function getStoredItem(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value !== null ? value : fallback;
  } catch {
    return fallback;
  }
}

export function setStoredItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
