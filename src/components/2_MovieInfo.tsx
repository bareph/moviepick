import type { Movie } from "../types.ts";
import { formatRuntime, getAgeLabel } from "../utils/movie.ts";

export default function MovieInfo({ movie }: { movie: Movie }) {
  return (
    <section>
      <img src={movie.poster} alt="{`${movie.title} 포스터`" />

      <div>
        <span>{getAgeLabel(movie.ageRating)}</span>
        <span>{movie.showStatus}</span>

        <h2>{movie.title}</h2>

        <dl>
          <dt>장르</dt>
          <dd>{movie.genre}</dd>
          <dt>감독</dt>
          <dd>{movie.director}</dd>
          <dt>개봉일</dt>
          <dd>{movie.releaseDate}</dd>
          <dt>상영 시간</dt>
          <dd>{formatRuntime(movie.runtime)}</dd>
        </dl>
        <button>예매하기</button>
      </div>
    </section>
  );
}
