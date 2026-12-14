import { useRole } from '@/entities/session';
import { MasterGate, PostJobForm } from '@/features/post-job';

export default function NewJobScreen() {
  const role = useRole();
  return role === 'MASTER' ? <MasterGate /> : <PostJobForm />;
}
