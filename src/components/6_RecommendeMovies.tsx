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
        <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <img
            src={movies[0].poster}
            alt={movies[0].title}
            className="aspect-2/3 w-full object-cover"
          />
          <span
            className={`${getAgeBadgeClass(movies[0].ageRating)} mx-4 mt-4 inline-block rounded px-2 py-0.5
            text-xs font-bold text-white`}
          >
            {getAgeLabel(movies[0].ageRating)}
          </span>
          <h4 className="mx-4 mt-2 text-lg font-bold">{movies[0].title}</h4>
          <p className="mx-4 mb-4 text-sm text-slate-500">
            {movies[0].genre} • {formatRuntime(movies[0].runtime)}
          </p>
        </article>
        <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <img
            src={movies[1].poster}
            alt={movies[1].title}
            className="aspect-2/3 w-full object-cover"
          />
          <span
            className={`${getAgeBadgeClass(movies[0].ageRating)} mx-4 mt-4 inline-block rounded px-2 py-0.5
            text-xs font-bold text-white`}
          >
            {getAgeLabel(movies[1].ageRating)}
          </span>
          <h4 className="mx-4 mt-2 text-lg font-bold">{movies[1].title}</h4>
          <p className="mx-4 mb-4 text-sm text-slate-500">
            {movies[1].genre} · {formatRuntime(movies[1].runtime)}
          </p>
        </article>
        <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <img
            src={movies[2].poster}
            alt={movies[2].title}
            className="aspect-2/3 w-full object-cover"
          />
          <span
            className={`${getAgeBadgeClass(movies[0].ageRating)} mx-4 mt-4 inline-block rounded px-2 py-0.5
            text-xs font-bold text-white`}
          >
            {getAgeLabel(movies[2].ageRating)}
          </span>
          <h4 className="mx-4 mt-2 text-lg font-bold">{movies[2].title}</h4>
          <p className="mx-4 mb-4 text-sm text-slate-500">
            {movies[2].genre} · {formatRuntime(movies[2].runtime)}
          </p>
        </article>
      </div>
    </section>
  );
}
