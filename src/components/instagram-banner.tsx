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
      <div className="mx-auto flex max-w-5xl items-center gap-2.5 px-4 py-2 sm:gap-3 sm:py-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[3px] border border-[#e7af4e]/70 bg-[#6b190c] text-[#e7af4e] sm:size-9">
          <InstagramGlyph className="size-4 sm:size-5" />
        </span>
        <p className="min-w-0 flex-1 font-heading text-sm leading-tight font-bold tracking-[-0.015em] sm:text-lg">
          Follow us on Instagram
          <span className="text-[#f6efe0]/55"> — </span>
          <span className="text-[#e7af4e]">{INSTAGRAM_HANDLE}</span>
        </p>
        <span className="inline-flex shrink-0 items-center justify-center rounded-[3px] bg-[#e7af4e] px-2.5 py-1.5 text-xs font-semibold text-[#212120] transition-colors group-hover:bg-[#f0c36a] sm:px-3.5 sm:py-1.5 sm:text-sm">
          Follow on Instagram
          <span aria-hidden="true" className="ml-1.5">
            →
          </span>
        </span>
      </div>
    </a>
  );
}
