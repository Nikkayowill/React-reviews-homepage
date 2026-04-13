import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Movie } from '../types';
import { apiClient } from '../services/api';
import MovieCard from '../components/MovieCard';

const ALL = 'All';

interface HomePageProps {
  onSelectMovie: (id: number) => void;
  search: string;
}

export default function HomePage({ onSelectMovie, search }: HomePageProps) {
  const { data: movies, isLoading, isError, error, refetch, isRefetching } = useQuery<Movie[], Error>({
    queryKey: ['movies'],
    queryFn: () => apiClient.getMovies(),
  });
  const showDevApiHint = import.meta.env.DEV;
  const [activeGenre, setActiveGenre] = useState<string>(ALL);

  const genres = useMemo(() => {
    if (!movies) return [];
    return [ALL, ...Array.from(new Set(movies.map(m => m.genre))).sort()];
  }, [movies]);

  const filtered = useMemo(() => {
    if (!movies) return [];
    return movies.filter(m => {
      const matchesSearch = search === '' || m.title.toLowerCase().includes(search.toLowerCase()) || m.genre.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = activeGenre === ALL || m.genre === activeGenre;
      return matchesSearch && matchesGenre;
    });
  }, [movies, search, activeGenre]);

  if (isLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 px-10 py-12 text-center shadow-[0_30px_80px_-36px_rgba(15,23,42,0.45)] backdrop-blur">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[var(--soft-red)] border-t-[var(--tomato-red)]"></div>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--muted-ink)]">Loading movies</p>
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="max-w-md rounded-[2rem] border border-[var(--soft-red)] bg-white/90 px-8 py-10 text-center shadow-[0_30px_80px_-36px_rgba(15,23,42,0.45)] backdrop-blur">
          <p className="mb-2 text-lg font-black text-[var(--tomato-red)]">Failed to load movies</p>
          <p className="text-sm text-slate-600">{error?.message}</p>
          <div className="mt-5 flex items-center justify-center">
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isRefetching}
              className="inline-flex items-center rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isRefetching ? 'Retrying...' : 'Retry'}
            </button>
          </div>
          {showDevApiHint && (
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.24em] text-[var(--muted-ink)]">Make sure the API is running at localhost:5148</p>
          )}
        </div>
      </main>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 px-10 py-12 text-center shadow-[0_30px_80px_-36px_rgba(15,23,42,0.45)] backdrop-blur">
          <p className="text-lg font-semibold text-[var(--ink)]">No movies available</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Hero */}
        <section className="relative mb-10 overflow-hidden rounded-[2rem] bg-[var(--ink)] px-8 py-12 text-white shadow-[0_35px_80px_-40px_rgba(15,23,42,0.6)] sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[var(--tomato-red)]/20 blur-3xl" />
          <div className="absolute -bottom-12 left-0 h-48 w-48 rounded-full bg-[var(--brand-gold)]/15 blur-3xl" />
          <div className="relative max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-white/70">
              <span className="h-2 w-2 rounded-full bg-[var(--fresh-green)]" />
              {movies.length} titles &bull; critic-reviewed
            </span>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your go-to source for<br />
              <span className="text-[var(--tomato-red)]">honest film reviews.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              Browse {movies.length} curated titles, filter by genre, and read full critic write-ups before you decide what to watch next.
            </p>
          </div>
        </section>

        {/* Genre filter pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {genres.map(genre => (
            <button
              key={genre}
              type="button"
              onClick={() => setActiveGenre(genre)}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                activeGenre === genre
                  ? 'border-[var(--tomato-red)] bg-[var(--tomato-red)] text-white shadow-sm'
                  : 'border-slate-300 bg-white/80 text-slate-700 hover:border-[var(--tomato-red)] hover:text-[var(--tomato-red)]'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {filtered.length === movies.length
              ? `${movies.length} titles`
              : `${filtered.length} of ${movies.length} titles`}
            {search && <span className="ml-1">for &ldquo;{search}&rdquo;</span>}
          </p>
        </div>

        {/* Movie grid */}
        {filtered.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center">
            <p className="text-lg font-semibold text-slate-500">No movies match your search.</p>
            <button
              type="button"
              onClick={() => { setActiveGenre(ALL); }}
              className="mt-4 rounded-full bg-[var(--ink)] px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map(movie => (
              <MovieCard key={movie.id} movie={movie} onSelect={() => onSelectMovie(movie.id)} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
