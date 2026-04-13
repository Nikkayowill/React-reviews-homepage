interface NavbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onLogoClick: () => void;
}

export default function Navbar({ search, onSearchChange, onLogoClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--ink)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={onLogoClick}
          className="flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--tomato-red)] text-sm font-black text-white shadow">
            🎬
          </span>
          <span className="hidden text-lg font-black tracking-tight text-white sm:block">
            CriticHub
          </span>
        </button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search bar */}
        <div className="relative w-full max-w-xs sm:max-w-sm">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/40">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </span>
          <input
            type="search"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Search movies…"
            className="w-full rounded-full border border-white/15 bg-white/10 py-2 pl-9 pr-4 text-sm text-white placeholder:text-white/40 focus:border-[var(--tomato-red)] focus:bg-white/15 focus:outline-none transition"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-3 flex items-center text-white/40 hover:text-white"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
