// Limit this edition to January on the IIT Delhi calendar.
const start = Date.parse("2027-01-01T00:00:00+05:30");
const end = Date.parse("2027-02-01T00:00:00+05:30");

export function isNewYearEdition(now = Date.now()) {
  return now >= start && now < end;
}

export function syncNewYearEdition() {
  let timer: number;
  const sync = () => {
    window.clearTimeout(timer);
    const now = Date.now();
    const root = document.documentElement;
    if (isNewYearEdition(now)) root.dataset.edition = "winter";
    else delete root.dataset.edition;
    if (now < end) {
      // Browser timers use a signed 32-bit delay; January is longer than that.
      timer = window.setTimeout(sync, Math.min((now < start ? start : end) - now, 2_147_483_647));
    }
  };
  sync();
  window.addEventListener("pageshow", sync);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("pageshow", sync);
  };
}
