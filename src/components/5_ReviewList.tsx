import type { Review } from "../types.ts";
import { getAverageRating } from "../utils/movie.ts";

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  const average = getAverageRating(reviews);
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <p
        className={`mb-4 text-lg font-bold ${average >= 4 ? "text-emerald-600" : "text-amber-500"}`}
      >
        평균 별점 ⭐ {average} / 5 {average >= 4 ? "(호평)" : "(보통)"}
      </p>

      <ul className="flex flex-col gap-3">
        {/* review = 지금 돌고 있는 리뷰 1개 */}
        {reviews.map((review) => (
          <li
            key={review.id}
            className="rounded-xl border border-slate-200 p-4"
          >
            <span className="font-semibold">{review.author}</span>
            <span className="ml-2 text-sm text-amber-500">
              ⭐{review.rating}
            </span>
            <p className="mt-1 text-slate-600">{review.content}</p>
            <p className="mt-1 text-xs text-slate-400">{review.date}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
