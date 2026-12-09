import { ComponentType, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface StudioVisualImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  objectClass?: string;
  className?: string;
  eager?: boolean;
  FallbackIcon?: ComponentType<{ className?: string }>;
}

export function StudioVisualImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  objectClass = 'object-cover',
  className = '',
  eager = true,
  FallbackIcon,
}: StudioVisualImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#090B0F] ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F1520] to-[#090B0F] p-4 text-center text-slate-500">
          {FallbackIcon ? (
            <FallbackIcon className="h-8 w-8 text-violet-400/70" />
          ) : (
            <ImageOff className="h-7 w-7 text-slate-500" />
          )}
          <span className="text-[11px] text-slate-400 line-clamp-1">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(src)}
          className={`h-full w-full ${objectClass} transition-transform duration-300 group-hover:scale-[1.03]`}
        />
      )}
    </div>
  );
}
