import { Redirect } from 'expo-router';
import { usePrefs } from '@/shared/store/prefs';

export default function Index() {
  const onboarded = usePrefs((state) => state.onboarded);
  return <Redirect href={onboarded ? '/masters' : '/onboarding'} />;
}
