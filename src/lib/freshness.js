// A tab left open in a phone browser keeps running the old bundle for days.
// When the page comes back to the foreground, check whether a newer version
// was deployed and reload once if so. User data lives in localStorage, so a
// reload loses nothing.
const currentBundle = () =>
  [...document.querySelectorAll('script[type="module"][src]')].map(s => new URL(s.src).pathname).find(p => p.includes("/assets/index-"));

export function watchForNewVersion() {
  if (import.meta.env.DEV) return;
  const mine = currentBundle();
  if (!mine) return;
  let lastCheck = Date.now();
  const check = async () => {
    if (document.visibilityState !== "visible" || Date.now() - lastCheck < 60_000) return;
    lastCheck = Date.now();
    try {
      const html = await (await fetch("/", { cache: "no-store" })).text();
      const live = html.match(/\/assets\/index-[\w-]+\.js/)?.[0];
      if (live && live !== mine) window.location.reload();
    } catch { /* offline: try again later */ }
  };
  document.addEventListener("visibilitychange", check);
  window.addEventListener("focus", check);
}
