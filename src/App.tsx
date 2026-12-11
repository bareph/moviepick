import { useEffect, useState } from "react";
import type { LoadStatus, Movie } from "./types.ts";
import { fetchMovies } from "./utils/api.ts";

import Header from "./components/1_Header.tsx";
import MovieInfo from "./components/2_MovieInfo.tsx";
import Synopsis from "./components/3_Synopsis.tsx";
import CastList from "./components/4_CastList.tsx";
import ReviewList from "./components/5_ReviewList.tsx";
import RecommendedMovies from "./components/6_RecommendeMovies.tsx";
import Footer from "./components/7_Footer.tsx";
import MovieList from "./components/9_MovieList.tsx";

// import { movies } from "./data/movies.ts";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  async function loadMovies() {
    setStatus("loading");
    try {
      const data = await fetchMovies();
      setMovies(data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  if (status === "loading")
    return <p className="p-10 text-center">불러오는 중...</p>;
  if (status === "error")
    return (
      <div className="flex flex-col items-center gap-4 p-10">
        <p className="text-red-500">영화를 불러오지 못했습니다.</p>
        <button
          onClick={loadMovies}
          className="rounded-lg bg-slate-900 px-4 py-2 text-white
      hover:bg-slate-700"
        >
          다시 시도
        </button>
      </div>
    );
  if (status === "success")
    return (
      <div className="min-h-screen bg-slate-100 text-slate-800">
        <Header />
        <main className="mx-auto max-w-6xl px-6 py-10">
          <h2 className="mb-6 text-2xl font-bold">전체 영화</h2>
          <MovieList movies={movies} />
        </main>
        <Footer />
      </div>
    );

  const mainMovie = movies[0];
  const recommended = movies.slice(1);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />
      <main
        className="
        mx-auto max-w-6xl 
        flex flex-col gap-8
        px-6 py-10"
      >
        <MovieInfo movie={mainMovie} />
        <Synopsis text={mainMovie.synopsis} />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <RecommendedMovies movies={recommended} />
      </main>
      <Footer />
    </div>
  );
}
