import Image from 'next/image'
import { MaterialIcon } from './MaterialIcon'

export function Hero({
  onOpenChat,
  onAskQuestion,
}: {
  onOpenChat: () => void
  onAskQuestion?: (question: string) => void
}) {
  return (
    <>
      <section className="flex flex-col items-center gap-10 pb-12 pt-12 md:flex-row md:gap-16 md:pb-16 md:pt-20">
        <div className="flex-1 space-y-7 md:space-y-8">
          <div className="inline-flex items-center space-x-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 shadow-sm dark:border-white/10 dark:bg-white/5">
            <span className="flex h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
            <span className="font-code text-[9px] font-bold uppercase tracking-[0.18em] text-indigo-700 dark:text-secondary sm:text-[10px] sm:tracking-[0.2em]">
              Open to Backend & Applied AI Roles
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-7xl">
            Backend &<br />
            <span className="bg-gradient-to-r from-indigo-500 via-primary to-violet-500 bg-clip-text text-transparent">
              Applied AI
            </span><br />
            Engineer
          </h1>

          <p className="max-w-xl text-base font-light leading-relaxed text-slate-600 dark:text-on-surface-variant md:text-lg">
            London-based backend engineer with 5+ years of experience building scalable FinTech systems, payment infrastructure, and real-time APIs. Now building applied AI-driven backend products.
          </p>

          <div className="flex w-full flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-5 md:pt-4">
            <a
              className="flex w-full items-center justify-center gap-3 rounded-full bg-slate-900 px-8 py-4 font-bold text-white transition-all hover:scale-105 active:scale-95 sm:w-auto md:px-10 dark:bg-white dark:text-background"
              href="#experience"
            >
              View Experience <MaterialIcon name="north_east" className="text-xl" />
            </a>

            <button
              className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-slate-100 px-8 py-4 font-bold text-slate-900 transition-all hover:bg-slate-200 sm:w-auto md:px-10 dark:border-white/10 dark:bg-surface-container-high dark:text-white"
              onClick={onOpenChat}
            >
              <MaterialIcon name="smart_toy" /> Ask my AI
            </button>
          </div>
        </div>

        <div className="group relative w-full max-w-[22rem] md:w-auto md:max-w-none">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-indigo-500 to-violet-600 opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-40" />

          <div className="glass-card relative h-80 w-full overflow-hidden rounded-[2rem] border border-slate-200 md:h-[400px] md:w-[400px] dark:border-white/10">
            <Image
              src="/ahmet-kutay-ural.jpg"
              alt="Ahmet Kutay Ural"
              fill
              priority
              sizes="(max-width: 768px) 352px, 400px"
              className="scale-125 object-cover object-[50%_35%] grayscale contrast-110 brightness-95 transition-all duration-1000 group-hover:scale-[1.18] group-hover:grayscale-0"
            />
          </div>
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <div className="glass-card flex max-w-4xl flex-col gap-4 rounded-3xl border-indigo-500/20 bg-indigo-500/5 p-5 sm:flex-row sm:items-start sm:gap-5 md:p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/20">
            <MaterialIcon name="auto_awesome" className="text-indigo-400" />
          </div>

          <div>
            <h4 className="mb-1 text-lg font-bold text-slate-900 dark:text-white">
              This isn’t just a CV. It’s an AI trained on it.
            </h4>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-on-surface-variant">
              Ask about my experience, projects, visa status, availability, or role fit.
              <br />
              <br />
              Explore how I design systems, make architecture decisions, and approach engineering problems.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                'What have you built with FastAPI?',
                'Are you suitable for Applied AI roles?',
                'What is your visa status?',
              ].map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => {
                    if (onAskQuestion) {
                      onAskQuestion(question)
                      return
                    }
                    onOpenChat()
                  }}
                  className="rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:border-indigo-500/40 hover:bg-indigo-500/10 dark:text-secondary dark:hover:bg-white/10"
                >
                  {question}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenChat}
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600 transition hover:gap-3 hover:text-indigo-700 dark:text-secondary dark:hover:text-white"
            >
              Ask anything
              <MaterialIcon name="arrow_forward" className="text-base" />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}