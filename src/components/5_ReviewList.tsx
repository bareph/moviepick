import type { Review } from "../types.ts";
import { getAverageRating } from "../utils/movie.ts";

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  const average = getAverageRating(reviews);
  return (
    <section>
      <p>
        평균 별점 ⭐ {average} / 5 {average >= 4 ? "(호평)" : "(보통)"}
      </p>

      <ul>
        <li>
          <span>{reviews[0].author}</span>
          <span>⭐{reviews[0].rating}</span>
          <p>{reviews[0].content}</p>
          <p>{reviews[0].date}</p>
        </li>
        <li>
          <span>{reviews[1].author}</span>
          <span>⭐{reviews[1].rating}</span>
          <p>{reviews[1].content}</p>
          <p>{reviews[1].date}</p>
        </li>
        <li>
          <span>{reviews[2].author}</span>
          <span>⭐{reviews[2].rating}</span>
          <p>{reviews[2].content}</p>
          <p>{reviews[2].date}</p>
        </li>
      </ul>
    </section>
  );
}
