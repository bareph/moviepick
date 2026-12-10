export default function Synopsis({ text }: { text: string }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-xl font-bold">줄거리</h3>
      <p className="leading-relaxed text-slate-600">{text}</p>
    </section>
  );
}
