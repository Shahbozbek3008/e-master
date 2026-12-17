import { useLocalSearchParams } from 'expo-router';
import { MasterReviewsList } from '@/widgets/master-reviews';

export default function MasterReviewsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <MasterReviewsList masterId={id} />;
}
