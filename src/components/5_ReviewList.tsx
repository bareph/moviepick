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
        <li className="rounded-2xl border border-slate-200 p-4">
          <span className="font-semibold">{reviews[0].author}</span>
          <span className="ml-2 text-sm text-amber-500">
            ⭐{reviews[0].rating}
          </span>
          <p className="mt-1 text-slate-600">{reviews[0].content}</p>
          <p className="mt-1 text-slate-400 text-xs">{reviews[0].date}</p>
        </li>
        <li className="rounded-2xl border border-slate-200 p-4">
          <span className="font-semibold">{reviews[1].author}</span>
          <span className="ml-2 text-sm text-amber-500">
            ⭐{reviews[1].rating}
          </span>
          <p className="mt-1 text-slate-600">{reviews[1].content}</p>
          <p className="mt-1 text-slate-400 text-xs">{reviews[1].date}</p>
        </li>
        <li className="rounded-2xl border border-slate-200 p-4">
          <span className="font-semibold">{reviews[2].author}</span>
          <span className="ml-2 text-sm text-amber-500">
            ⭐{reviews[2].rating}
          </span>
          <p className="mt-1 text-slate-600">{reviews[2].content}</p>
          <p className="mt-1 text-slate-400 text-xs">{reviews[2].date}</p>
        </li>
      </ul>
    </section>
  );
}
