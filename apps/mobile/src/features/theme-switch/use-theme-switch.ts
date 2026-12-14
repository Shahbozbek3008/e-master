import { useColorScheme } from 'react-native';
import { usePrefs, type ThemePreference } from '@/shared/store/prefs';
import { useTheme, useThemeTransition, type Point } from '@/shared/theme';

export function useThemeSwitch() {
  const theme = usePrefs((state) => state.theme);
  const setTheme = usePrefs((state) => state.setTheme);
  const { scheme } = useTheme();
  const system = useColorScheme() === 'light' ? 'light' : 'dark';
  const { run } = useThemeTransition();

  return (next: ThemePreference, origin?: Point) => {
    if (next === theme) return;
    const nextScheme = next === 'system' ? system : next;
    if (nextScheme === scheme) {
      setTheme(next);
      return;
    }
    run(() => setTheme(next), { mode: nextScheme === 'dark' ? 'expand' : 'collapse', origin });
  };
}
