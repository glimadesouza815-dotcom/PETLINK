import { useState } from 'react';

interface PetImageProps {
  src: string;
  alt: string;
  className?: string;
  speciesLabel?: string;
}

export function PetImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  speciesLabel = 'Pet',
}: PetImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container to-primary-soft text-primary p-4 text-center"
      >
        <span className="material-symbols-outlined text-[36px] text-secondary-deep" aria-hidden="true">
          pets
        </span>
        <span className="font-label text-xs font-bold text-primary/80 truncate max-w-full">
          {speciesLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
