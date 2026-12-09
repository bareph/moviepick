import type { CastMember } from "../types.ts";

export default function CastList({ cast }: { cast: CastMember[] }) {
  return (
    <section>
      <h3>출연진</h3>
      <div>
        <div>
          <p>{cast[0].name}</p>
          <p>{cast[0].name}</p>
        </div>
        <div>
          <p>{cast[1].name}</p>
          <p>{cast[1].name}</p>
        </div>
        <div>
          <p>{cast[2].name}</p>
          <p>{cast[2].name}</p>
        </div>
        <div>
          <p>{cast[3].name}</p>
          <p>{cast[3].name}</p>
        </div>
      </div>
    </section>
  );
}
