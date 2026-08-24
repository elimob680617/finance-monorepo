'use client';

function FinanceContent() {
  return (
    <>
      {/* Page Title */}
      <div className="fi-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <h1 className="flex items-center gap-2 font-[800]">سلام کاربر 👋</h1>
          <p className="text-text-muted mt-1 text-sm">نگاهی به وضعیت مالی امروز</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-dark-600/60 border-dark-500/50 text-text-secondary hover:text-text-primary hover:border-dark-400 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M3 12h18" />
              <path d="M3 18h18" />
            </svg>
            Export
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-purple-500/20 transition-opacity hover:opacity-90">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            New Transaction
          </button>
        </div>
      </div>
    </>
  );
}

export default FinanceContent;
