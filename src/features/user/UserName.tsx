import { useAppSelector } from '../../store';

export default function UserName() {
  const userName = useAppSelector((store) => store.user.userName);

  if (!userName) return null;

  return (
    <div className="hidden text-sm font-semibold md:block">{userName}</div>
  );
}
