import type { CastMember } from "../types.ts";

export default function CastList({ cast }: { cast: CastMember[] }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-xl font-bold">출연진</h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="font-semibold">{cast[0].name}</p>
          <p className="text-sm text-slate-500">{cast[0].role}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="font-semibold">{cast[1].name}</p>
          <p className="text-sm text-slate-500">{cast[1].role}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="font-semibold">{cast[2].name}</p>
          <p className="text-sm text-slate-500">{cast[2].role}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="font-semibold">{cast[3].name}</p>
          <p className="text-sm text-slate-500">{cast[3].role}</p>
        </div>
      </div>
    </section>
  );
}
