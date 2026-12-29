interface MotivationFooterProps {
  quote: string;
  slideLabel: string;
}

export function MotivationFooter({ quote, slideLabel }: MotivationFooterProps) {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-[#060a14]/95">
      <div className="mx-auto flex max-w-[1380px] flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm font-medium text-slate-300 leading-relaxed">
          “{quote}”
        </p>
        <p className="text-xs text-slate-500 whitespace-nowrap shrink-0">
          {slideLabel} · By Mister Jonas
        </p>
      </div>
    </footer>
  );
}
