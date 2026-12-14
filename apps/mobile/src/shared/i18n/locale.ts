import { usePrefs } from '@/shared/store/prefs';

export const useAppLocale = () => usePrefs((state) => state.locale);
