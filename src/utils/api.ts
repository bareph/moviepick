import type { Movie } from "../types";

export async function fetchMovies(): Promise<Movie[]> {
  const res = await fetch("/api/movies.json");

  if (!res.ok) {
    throw new Error(`서버응답 실패: ${res.status}`);
  }

  return res.json();
}
