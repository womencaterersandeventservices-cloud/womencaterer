import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-burgundy via-burgundy-deep to-forest p-6 text-center text-ivory ${className}`}
      >
        <UtensilsCrossed className="mb-3 h-7 w-7 text-gold-light" strokeWidth={1.5} />
        <p className="font-display text-lg font-semibold tracking-wide text-ivory">
          {fallbackTitle || 'Woman Caterers & Event Services'}
        </p>
        <p className="mt-1 text-xs text-ivory/75">Lalpur, Ranchi</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
