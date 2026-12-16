// Uses window.storage (Claude artifact environment) when available,
// falls back to localStorage when running as a standalone deployed site.

export const store = {
  async get(key) {
    try {
      if (typeof window !== "undefined" && window.storage) {
        const res = await window.storage.get(key);
        return res ? JSON.parse(res.value) : null;
      }
    } catch (e) { /* key not found or storage unavailable */ }
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
    } catch (e) { /* ignore */ }
    return null;
  },
  async set(key, value) {
    try {
      if (typeof window !== "undefined" && window.storage) {
        await window.storage.set(key, JSON.stringify(value));
        return;
      }
    } catch (e) { /* ignore */ }
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (e) { /* ignore */ }
  },
  async remove(key) {
    try {
      if (typeof window !== "undefined" && window.storage) {
        await window.storage.delete(key);
        return;
      }
    } catch (e) { /* ignore */ }
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch (e) { /* ignore */ }
  },
};
