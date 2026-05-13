export function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 md:mb-16">
      <div className="mb-3 flex items-center gap-3">
        <p className="font-code text-[10px] font-semibold uppercase tracking-[0.26em] text-indigo-600/90 dark:text-primary md:text-[11px] md:tracking-[0.3em]">
          {eyebrow}
        </p>
        <div className="h-px flex-1 bg-indigo-200/70 dark:bg-white/10" />
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
        {title}
      </h2>
    </div>
  )
}