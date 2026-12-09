export default function Header() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-extrabold tracking-wide">
          🎬MOVIE <span className="text-amber-400">PICK</span>
        </h1>
        <nav className="hidden gap-6 text-sm text-slate-300 sm:flex">
          <span>현재 상영작</span>
          <span>개봉 예정</span>
          <span>리뷰</span>
        </nav>
      </div>
    </header>
  );
}
