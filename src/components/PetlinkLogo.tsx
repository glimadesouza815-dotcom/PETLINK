import { useState } from 'react';
import { PETLINK_LOGO_URL } from '../data/initialData';

interface PetlinkLogoProps {
  className?: string;
}

export function PetlinkLogo({
  className = 'w-48 h-48 object-cover object-[50%_46%] scale-[1.35]',
}: PetlinkLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-40 h-40 rounded-3xl bg-primary-soft border border-outline-variant flex flex-col items-center justify-center gap-2">
        <span
          className="material-symbols-outlined text-[64px] text-secondary-deep"
          aria-hidden="true"
        >
          pets
        </span>
        <span className="font-display text-xs font-extrabold tracking-widest text-primary">
          PETLINK
        </span>
      </div>
    );
  }

  return (
    <img
      src={PETLINK_LOGO_URL}
      alt="Logotipo PETLINK"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
