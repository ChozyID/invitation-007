interface ChozyCreditProps {
  /** Warna teks mengikuti palet template, mis. "text-white/60" */
  className?: string;
}

/** Kredit pembuat undangan — seragam di semua template Chozy ID. */
export function ChozyCredit({ className = "" }: ChozyCreditProps) {
  return (
    <div
      className={`flex flex-col items-center gap-2 text-center ${className}`}
    >
      <p className="text-[10px] uppercase tracking-[0.3em] opacity-80">
        Made with <span aria-label="love">♥</span>
      </p>
      <a
        href="https://chozy.id"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] transition-opacity hover:opacity-80"
      >
        <img
          src="/chozy.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4"
        />
        Chozy ID
      </a>
    </div>
  );
}
