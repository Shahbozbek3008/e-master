import { useRole } from '@/entities/session';
import { GuestAccount, MasterAccount, UserAccount } from '@/widgets/account';

export default function AccountScreen() {
  const role = useRole();
  if (role === 'MASTER') return <MasterAccount />;
  if (role === 'USER') return <UserAccount />;
  return <GuestAccount />;
}
