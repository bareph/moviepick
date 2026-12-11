import type { Movie } from "../types.ts";
import {
  formatRuntime,
  getAgeBadgeClass,
  getAgeLabel,
} from "../utils/movie.ts";

export default function RecommendedMovies({ movies }: { movies: Movie[] }) {
  return (
    <section>
      <h3 className="mb-4 text-xl font-bold">이런 영화는 어때요?</h3>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {movies.map((movie) => (
          <article
            key={movie.id}
            className="overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <img
              src={movie.poster}
              alt={movie.title}
              className="aspect-2/3 w-full object-cover"
            />
            <span
              className={`${getAgeBadgeClass(movie.ageRating)} mx-4 mt-4 inline-block rounded px-2 py-0.5 text-xs font-bold text-white`}
            >
              {getAgeLabel(movie.ageRating)}
            </span>
            <h4 className="mx-4 mt-2 text-lg font-bold">{movie.title}</h4>
            <p className="mx-4 mb-4 text-sm text-slate-500">
              {movie.genre} · {formatRuntime(movie.runtime)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
