'use client'

import type { DetailItem } from '@/data/cv'
import { MaterialIcon } from './MaterialIcon'
import { TechPills } from './Cards'

export function DetailModal({ item, onClose }: { item: DetailItem | null; onClose: () => void }) {
  if (!item) return null

  return (
    <div
      onMouseDown={onClose}
      className="fixed inset-0 z-[100] flex animate-[fadeIn_180ms_ease-out] items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div
        onMouseDown={(event) => event.stopPropagation()}
        className="max-h-[86vh] w-full max-w-3xl animate-[modalIn_220ms_cubic-bezier(0.16,1,0.3,1)] overflow-y-auto rounded-[1.5rem] border border-white/60 bg-[radial-gradient(900px_circle_at_18%_10%,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.86)_32%,transparent_58%),linear-gradient(135deg,rgba(255,255,255,0.92)_0%,rgba(238,242,255,0.82)_38%,rgba(196,181,253,0.55)_100%)] p-5 shadow-[0_40px_120px_rgba(15,23,42,0.18)] backdrop-blur-3xl sm:rounded-[2rem] sm:p-8 dark:!bg-none dark:!bg-[#171722]/95 dark:border-white/10 dark:shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 font-code text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-700 dark:text-primary">
              {item.kind}
            </p>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {item.title}
            </h3>

            <p className="mt-2 text-sm font-medium text-indigo-700 dark:text-indigo-400">
              {item.eyebrow} • {item.meta}
            </p>
          </div>

          <button
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15 dark:hover:text-white"
            aria-label="Close modal"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>

        <p className="mb-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-on-surface-variant">
          {item.description}
        </p>

        <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <TechPills tags={item.tech} />

        {item.link ? (
          <a
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-500 sm:w-fit"
            href={item.link}
          >
            Open project <MaterialIcon name="open_in_new" className="text-sm" />
          </a>
        ) : null}
      </div>
    </div>
  )
}