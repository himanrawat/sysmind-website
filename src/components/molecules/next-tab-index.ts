/**
 * Returns the tab index a key press moves focus to, following the WAI-ARIA tabs
 * pattern: arrows wrap around, Home and End jump to the ends. Returns null for
 * any other key so the browser keeps its default behaviour.
 */
export function nextTabIndex(
  currentIndex: number,
  key: string,
  tabCount: number,
): number | null {
  if (key === 'ArrowRight') return (currentIndex + 1) % tabCount;
  if (key === 'ArrowLeft') return (currentIndex - 1 + tabCount) % tabCount;
  if (key === 'Home') return 0;
  if (key === 'End') return tabCount - 1;
  return null;
}
