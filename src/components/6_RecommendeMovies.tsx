import type { Movie } from "../types.ts";
import { formatRuntime, getAgeLabel } from "../utils/movie.ts";

export default function RecommendedMovies({ movies }: { movies: Movie[] }) {
  return (
    <section>
      <h3>이런 영화는 어때요?</h3>
      <div>
        <article>
          <img src="{movies[0].poster" alt="{movies[0].title" />
          <span>{getAgeLabel(movies[0].ageRating)}</span>
          <h4>{movies[0].title}</h4>
          <p>
            {movies[0].genre} • {formatRuntime(movies[0].runtime)}
          </p>
        </article>
        <article>
          <img src={movies[1].poster} alt={movies[1].title} />
          <span>{getAgeLabel(movies[1].ageRating)}</span>
          <h4>{movies[1].title}</h4>
          <p>
            {movies[1].genre} · {formatRuntime(movies[1].runtime)}
          </p>
        </article>
        <article>
          <img src={movies[2].poster} alt={movies[2].title} />
          <span>{getAgeLabel(movies[2].ageRating)}</span>
          <h4>{movies[2].title}</h4>
          <p>
            {movies[2].genre} · {formatRuntime(movies[2].runtime)}
          </p>
        </article>
      </div>
    </section>
  );
}
