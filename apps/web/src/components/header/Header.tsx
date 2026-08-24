export default function Header() {
  return (
    <header className="bg-dark-800/80 sticky top-0 z-40 border-b border-gray-700 backdrop-blur-xl">
      {/* Top Header */}
      <div className="overflow-hidden border-b border-gray-700 text-[12px] text-gray-400">
        <div className="ticker-strip flex gap-8 px-4 py-2">
          <span className="inline-flex items-center gap-2">فولاد</span>
          <span className="inline-flex items-center gap-2">فولاد</span>
        </div>
      </div>
      {/* Search */}
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center gap-3 px-4">
        <button className="rounded-lg p-2 hover:bg-white/5 lg:block">O</button>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-[12px] border border-[#20405f] bg-[#11243a] text-[13px] font-[800] text-sky-300">
            ره
          </div>
          <div className="hidden sm:block">
            <div className="text-md font-[700]">
              رهاورد هوشمند
              <span className="text-sky-400">Pro</span>
              <span className="ml-1 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] text-emerald-300">
                v4.1
              </span>
            </div>
            <div className="text-xs">
              Iran Financial Intelligence • TSE / Gold / FX • Series A Ready
            </div>
          </div>
        </div>

        {/* <div className="relative hidden w-full max-w-md md:block">
          <svg
            className="text-text-muted absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search transactions, cards..."
            className="bg-dark-600/60 border-dark-500/50 text-text-primary placeholder-text-muted focus:bg-dark-600 h-9 w-full rounded-xl border pl-10 pr-4 text-sm transition-all focus:border-purple-500/50 focus:outline-none"
          />
          <kbd className="text-text-muted bg-dark-500/80 absolute right-3 top-1/2 -translate-y-1/2 rounded px-1.5 py-0.5 font-mono text-[10px]">
            ⌘K
          </kbd>
        </div> */}

        <div className="mr-auto flex gap-1.5">
          {/* Right Actions */}

          {/* Currency */}
          <button className="rounded-lg p-2 hover:bg-white/5">
            <svg
              className="h-3 w-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {/* Notifications */}
          <button className="relative rounded-lg p-2 hover:bg-white/5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>

            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
          </button>

          {/* Messages */}
          <button className="relative rounded-lg p-2 hover:bg-white/5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="ring-dark-700 absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] font-bold text-white ring-2">
              5
            </span>
          </button>

          {/* Profile */}
          <button className="flex items-center gap-2 rounded-full border border-gray-700 py-1 pe-2 ps-2">
            <div className="ring-dark-500/50 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-purple-400 to-pink-400 text-xs font-bold text-white ring-2 transition-all hover:ring-purple-500/30">
              JD
            </div>
            <div className="hidden pr-1 text-right leading-tight sm:block">
              <div className="text-[12px] font-[700] text-[#cfe2f3]">الهام مبینی</div>
              <div className="text-[10.5px] text-amber-200">Pro.2AF</div>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
