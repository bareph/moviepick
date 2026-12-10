import type { Movie } from "../types.ts";
import {
  formatRuntime,
  getAgeLabel,
  getAgeBadgeClass,
} from "../utils/movie.ts";

export default function MovieInfo({ movie }: { movie: Movie }) {
  return (
    <section className="flex flex-col gap-8 md:flex-row">
      <img
        src={movie.poster}
        alt="{`${movie.title} 포스터`"
        className="w-full rounded-2xl shadow-lg md:w-72"
      />

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 ">
          <span
            className={`${getAgeBadgeClass(movie.ageRating)} rounded-md px-2 py-1 text-xs font-bold text-white`}
          >
            {getAgeLabel(movie.ageRating)}
          </span>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold
          `${movie.showStatus === '상영 중' ? 'bg-emerald-100' : 'bg-slate-500'}`"
          >
            {movie.showStatus}
          </span>
        </div>

        <h2 className="text-3xl font-bold md:text-4xl">{movie.title}</h2>

        <dl className="grid grid-cols-[5rem_1fr] gap-y-2 text-slate-600">
          <dt className="font-bold text-slate-800">장르</dt>
          <dd>{movie.genre}</dd>
          <dt className="font-bold text-slate-800">감독</dt>
          <dd>{movie.director}</dd>
          <dt className="font-bold text-slate-800">개봉일</dt>
          <dd>{movie.releaseDate}</dd>
          <dt className="font-bold text-slate-800">상영 시간</dt>
          <dd>{formatRuntime(movie.runtime)}</dd>
        </dl>
        <button
          className="mt-2 w-fit rounded-lg bg-amber-400 px-6 py-3 font-bold text-slate-900
        hover:bg-amber-300 "
        >
          예매하기
        </button>
      </div>
    </section>
  );
}
