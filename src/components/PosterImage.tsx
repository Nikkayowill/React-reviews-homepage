import { useEffect, useState } from 'react';

interface PosterImageProps {
  src?: string | null;
  title: string;
  className?: string;
  imageClassName?: string;
  aspect?: 'poster' | 'wide';
}

const accentThemes = [
  'from-amber-500 via-red-500 to-rose-700',
  'from-cyan-500 via-sky-600 to-blue-800',
  'from-emerald-500 via-teal-600 to-cyan-800',
  'from-fuchsia-500 via-pink-600 to-rose-800',
  'from-orange-500 via-amber-600 to-yellow-700',
  'from-violet-500 via-indigo-600 to-slate-800',
];

function getTitleSeed(title: string) {
  return Array.from(title).reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function getTitleInitials(title: string) {
  const initials = title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0]?.toUpperCase())
    .join('');

  return initials || 'MR';
}

export default function PosterImage({
  src,
  title,
  className = '',
  imageClassName = '',
  aspect = 'poster',
}: PosterImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const theme = accentThemes[getTitleSeed(title) % accentThemes.length];
  const showImage = Boolean(src) && !hasError;
  const ratioClass = aspect === 'wide' ? 'aspect-[16/10]' : 'aspect-[2/3]';

  return (
    <div className={`relative overflow-hidden ${ratioClass} ${className}`.trim()}>
      {showImage ? (
        <img
          src={src ?? undefined}
          alt={title}
          className={`h-full w-full object-cover ${imageClassName}`.trim()}
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${theme} p-5 text-white`.trim()}>
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.35em] text-white/75">
            <span>Movie</span>
            <span>Reviews</span>
          </div>
          <div>
            <div className="mb-3 text-4xl font-black tracking-tight text-white/90">
              {getTitleInitials(title)}
            </div>
            <h3 className="max-w-[12ch] text-2xl font-black leading-tight text-white drop-shadow-sm">
              {title}
            </h3>
          </div>
          <div className="text-xs font-medium uppercase tracking-[0.3em] text-white/70">
            Poster unavailable
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
    </div>
  );
}