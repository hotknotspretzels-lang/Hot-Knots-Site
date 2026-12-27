import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/business";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="4.25" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.35" cy="6.65" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function InstagramBanner() {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border-b border-[#212120]/20 bg-[#7e1e0e] text-[#f6efe0] transition-colors hover:bg-[#6b190c] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#e7af4e]"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-8">
        <div className="flex items-start gap-4 sm:items-center">
          <span className="mt-0.5 flex size-12 shrink-0 items-center justify-center rounded-[3px] border border-[#e7af4e]/70 bg-[#6b190c] text-[#e7af4e] sm:mt-0 sm:size-14">
            <InstagramGlyph className="size-7 sm:size-8" />
          </span>
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#e7af4e] uppercase">
              Instagram
            </p>
            <p className="mt-1 font-heading text-2xl leading-tight font-extrabold tracking-[-0.015em] sm:text-3xl">
              Follow us on Instagram
              <span className="text-[#f6efe0]/55"> — </span>
              <span className="text-[#e7af4e]">{INSTAGRAM_HANDLE}</span>
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#f6efe0]/85 sm:text-base">
              Daily trailer stops, fresh pretzel drops & Huntsville events
            </p>
          </div>
        </div>
        <span className="inline-flex w-full items-center justify-center rounded-[3px] bg-[#e7af4e] px-5 py-3 text-sm font-semibold text-[#212120] transition-colors group-hover:bg-[#f0c36a] sm:w-auto sm:shrink-0">
          Follow on Instagram
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </span>
      </div>
    </a>
  );
}
