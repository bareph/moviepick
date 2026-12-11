// 타입 가져오기
import type { AgeRating, Genre, Review } from "../types";

// 상영 시간 바꾸기
export function formatRuntime(minutes: number): string {
  // 숫자 하나 받기
  const hours = Math.floor(minutes / 60); // minutes 을 60을 나눠 값만 남기고 소숫점을 버림
  const rest = minutes % 60; // 나머지를 출력
  return `${hours}시간 ${rest}분`;
}

// 평균 평점 구하기
export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function getAgeLabel(rating: AgeRating): string {
  if (rating === "ALL") return "전체";
  if (rating === "12") return "12세";
  if (rating === "15") return "15세";
  return "청소년 관람불가";
}

export function getAgeBadgeClass(rating: AgeRating): string {
  if (rating === "ALL") return "bg-green-500";
  if (rating === "12") return "bg-sky-500";
  if (rating === "15") return "bg-amber-500";
  return "bg-red-600";
}

export function getGenreGradient(genre: Genre): string {
  if (genre === "SF") return "from-indigo-500 to-slate-900";
  return "from-emerald-600 to-slate-900";
}
