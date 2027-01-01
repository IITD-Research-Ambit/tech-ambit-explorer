import { useMemo, useSyncExternalStore } from "react";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-edition"] });
  return () => observer.disconnect();
}

const themeKey = () => `${document.documentElement.classList.contains("dark") ? "dark" : "light"}:${document.documentElement.dataset.edition ?? ""}`;

/** WebGL needs concrete colours rather than the CSS variables the portal uses. */
export function useAtlasPalette() {
  const theme = useSyncExternalStore(subscribeToTheme, themeKey);
  return useMemo(() => {
    const tokens = getComputedStyle(document.documentElement);
    const colour = (name: string) =>
      `hsl(${tokens.getPropertyValue(name).trim().split(/\s+/).join(", ")})`;
    const isDark = theme.startsWith("dark:");
    return {
      isDark,
      background: colour("--background"),
      ink: colour("--foreground"),
      muted: colour(isDark ? "--muted-foreground" : "--secondary-foreground"),
    };
  }, [theme]);
}
