import type { CastMember } from "../types.ts";

export default function CastList({ cast }: { cast: CastMember[] }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-xl font-bold">출연진</h3>

      <div className="rounded-xl bg-slate-50 p-4 text-center">
        {cast.map((member) => (
          // key: React가 카드들을 구분하는 고유 값 → 겹치지 않는 id 사용
          //      (맨 처음 질문하셨던 "same key" 경고가 이걸 잘못 줬을 때 나는 것)
          <div
            key={member.id}
            className="rounded-xl bg-slate-50 p-4 text-center"
          >
            <p className="font-semibold">{member.name}</p>
            <p className="text-sm text-slate-500">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
