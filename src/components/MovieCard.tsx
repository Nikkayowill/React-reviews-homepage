import type { Movie } from '../types';
import PosterImage from './PosterImage';

interface MovieCardProps {
  movie: Movie;
  onSelect: () => void;
}

export default function MovieCard({ movie, onSelect }: MovieCardProps) {
  const releaseYear = new Date(movie.releaseDate).getFullYear();

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tomato-red)] focus-visible:ring-offset-2"
    >
      {/* Poster */}
      <div className="relative">
        <PosterImage
          src={movie.imageUrl}
          title={movie.title}
          imageClassName="transition-transform duration-500 group-hover:scale-105"
        />
        {/* Rating badge */}
        <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-bold text-white backdrop-blur-sm">
          ★ {movie.rating}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 p-3">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-[var(--tomato-red)]">
          {movie.genre}
        </span>
        <h2 className="line-clamp-2 text-sm font-black leading-snug text-[var(--ink)]">
          {movie.title}
        </h2>
        <p className="mt-auto text-xs text-slate-500">{releaseYear}</p>
      </div>
    </button>
  );
}
