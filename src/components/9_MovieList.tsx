import type { Movie } from "../types";
import MovieCard from "./8_MovieCard"; // 같은 components 폴더라 ./

// 영화 배열을 받아서 카드 여러 장을 격자로 나열
export default function MovieList({ movies }: { movies: Movie[] }) {
  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}
