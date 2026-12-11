import type { Movie } from "../types";
import { getAverageRating, getGenreGradient } from "../utils/movie";

export default function MovieCard({ movie }: { movie: Movie }) {
  const average = getAverageRating(movie.reviews);

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div
        className={`flex aspect-2/3 item-end bg-linear-to-br p-4 ${getGenreGradient(movie.genre)}`}
      >
        <span className="text-2xl font-bold text-white">{movie.title}</span>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold">{movie.title}</h3>
        <p className="text-sm text-slate-500">{movie.genre}</p>
        <p>
          {movie.reviews.length === 0 ? (
            <span className="text-slate-400">리뷰 없음</span>
          ) : (
            <span className="font-semibold text-amber-500">
              ⭐{average}
              <span className="text-slate-400">({movie.reviews.length})</span>
            </span>
          )}
        </p>
      </div>
    </article>
  );
}
