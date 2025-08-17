import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface LinkButtonProps {
  children: ReactNode;
  to: string;
}

const className = 'text-blue-400 hover:text-blue-500 hover:underline';

export default function LinkButton({ children, to }: LinkButtonProps) {
  const navigate = useNavigate();

  if (to === '-1')
    return (
      <button onClick={() => void navigate(-1)} className={className}>
        {children}
      </button>
    );

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}
