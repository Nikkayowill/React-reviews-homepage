import { useQuery } from '@tanstack/react-query';
import type { Movie, Review } from '../types';
import { apiClient } from '../services/api';
import PosterImage from '../components/PosterImage';

interface MovieDetailPageProps {
  movieId: number;
  onBack: () => void;
}

function getScoreTone(score: number) {
  if (score >= 4) {
    return 'text-[var(--fresh-green)]';
  }

  if (score >= 3) {
    return 'text-[var(--brand-gold)]';
  }

  return 'text-[var(--tomato-red)]';
}

export default function MovieDetailPage({ movieId, onBack }: MovieDetailPageProps) {
  const { data: movie, isLoading: movieLoading, isError: movieError } = useQuery<Movie, Error>({
    queryKey: ['movie', movieId],
    queryFn: () => apiClient.getMovie(movieId),
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery<Review[], Error>({
    queryKey: ['reviews', movieId],
    queryFn: () => apiClient.getMovieReviews(movieId),
    enabled: !!movie,
  });

  const isLoading = movieLoading || reviewsLoading;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 px-10 py-12 text-center shadow-[0_30px_80px_-36px_rgba(15,23,42,0.45)] backdrop-blur">
          <div
            role="status"
            aria-label="Loading feature"
            className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[var(--soft-red)] border-t-[var(--tomato-red)]"
          >
            <span className="sr-only">Loading feature</span>
          </div>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--muted-ink)]">Loading feature</p>
        </div>
      </div>
    );
  }

  if (movieError || !movie) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="rounded-[2rem] border border-[var(--soft-red)] bg-white/90 px-10 py-12 text-center shadow-[0_30px_80px_-36px_rgba(15,23,42,0.45)] backdrop-blur">
          <p className="text-lg font-black text-[var(--tomato-red)]">Movie not found</p>
          <button
            onClick={onBack}
            className="mt-6 inline-flex items-center rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            ← Back to Movies
          </button>
        </div>
      </div>
    );
  }

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 'N/A';
  const averageScoreValue = reviews.length > 0 ? Number(averageRating) : null;
  const scoreTone = averageScoreValue === null ? 'text-slate-500' : getScoreTone(averageScoreValue);

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--ink)] shadow-sm backdrop-blur transition hover:border-[var(--soft-red)] hover:text-[var(--tomato-red)]"
        >
          <span aria-hidden="true">←</span>
          Back to movies
        </button>

        <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.92),_rgba(255,247,237,0.88)_40%,_rgba(254,226,226,0.8)_100%)] p-6 shadow-[0_35px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur sm:p-8">
          <div className="absolute -right-20 top-6 h-48 w-48 rounded-full bg-[var(--soft-red)]/70 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[320px_1fr] lg:items-start">
            <div>
              <PosterImage
                src={movie.imageUrl}
                title={movie.title}
                className="rounded-[1.75rem] shadow-[0_24px_60px_-28px_rgba(15,23,42,0.6)]"
              />
            </div>

            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-white">
                  {movie.genre}
                </span>
                <span className="rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[var(--muted-ink)]">
                  Rated {movie.rating}
                </span>
              </div>

              <h1 className="max-w-4xl text-4xl font-black tracking-tight text-[var(--ink)] sm:text-5xl">
                {movie.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
                {movie.synopsis}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-[1.5rem] border border-white/80 bg-white/78 p-5 shadow-sm">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-[var(--muted-ink)]">Critic score</p>
                  <p className={`mt-2 text-4xl font-black ${scoreTone}`}>{averageRating}<span className="text-lg text-slate-400">/5</span></p>
                </div>
                <div className="rounded-[1.5rem] border border-white/80 bg-white/78 p-5 shadow-sm">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-[var(--muted-ink)]">Release date</p>
                  <p className="mt-2 text-lg font-bold text-[var(--ink)]">{new Date(movie.releaseDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/80 bg-white/78 p-5 shadow-sm">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-[var(--muted-ink)]">Runtime</p>
                  <p className="mt-2 text-lg font-bold text-[var(--ink)]">{movie.runtimeHours}h {movie.runtimeMinutes}m</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/80 bg-white/78 p-5 shadow-sm">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-[var(--muted-ink)]">Review count</p>
                  <p className="mt-2 text-lg font-bold text-[var(--ink)]">{reviews.length}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_35px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur sm:p-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.32em] text-[var(--muted-ink)]">Critic desk</p>
              <h2 className="mt-2 text-2xl font-black text-[var(--ink)] sm:text-3xl">
                Critic Reviews ({reviews.length})
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              See how reviewers scored this film and read the full write-ups before deciding whether it deserves your time.
            </p>
          </div>

          {reviews.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center text-slate-600">
              No reviews available yet.
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {reviews.map(review => (
                <article key={review.id} className="rounded-[1.5rem] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.94))] p-6 shadow-sm">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-[var(--muted-ink)]">Critic</p>
                      <h3 className="mt-2 text-xl font-black text-[var(--ink)]">{review.criticName}</h3>
                    </div>
                    <div className="rounded-2xl bg-slate-950 px-4 py-3 text-right text-white shadow-sm">
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.28em] text-white/60">Score</p>
                      <p className={`mt-1 text-3xl font-black ${getScoreTone(review.rating)}`}>{review.rating}<span className="text-sm text-white/55">/5</span></p>
                    </div>
                  </div>

                  <p className="text-sm leading-7 text-slate-600">{review.content}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
