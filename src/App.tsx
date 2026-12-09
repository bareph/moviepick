import Header from "./components/1_Header.tsx";
import MovieInfo from "./components/2_MovieInfo.tsx";
import Synopsis from "./components/3_Synopsis.tsx";
import CastList from "./components/4_CastList.tsx";
import ReviewList from "./components/5_ReviewList.tsx";
import RecommendedMovies from "./components/6_RecommendeMovies.tsx";
import Footer from "./components/7_Footer.tsx";

import { movies } from "./data/movies.ts";

export default function App() {
  const mainMovie = movies[0];
  const recommended = movies.slice(1);

  return (
    <div
      className="
          min-h-screen bg-slate-100 text-slate-800"
    >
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
