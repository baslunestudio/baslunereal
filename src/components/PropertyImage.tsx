import React, { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { resolveAssetUrl } from '../utils/formatters';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export const PropertyImage: React.FC<PropertyImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#EFEFEA] via-[#E5E4DE] to-[#D9D8D0] flex flex-col items-center justify-center p-6 text-center text-[#5A5D60] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-2 text-[#114B3B]/60" strokeWidth={1.5} />
        <span className="text-xs font-medium line-clamp-2 max-w-[220px]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#EFEFEA] ${className}`}>
      <img
        src={resolvedSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
