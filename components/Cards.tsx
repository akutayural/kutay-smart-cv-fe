import type { DetailItem } from '@/data/cv'
import { MaterialIcon } from './MaterialIcon'
import { techIconMap } from './TechIcons'

const projectIconMap: Record<string, string> = {
  'smart-cv': 'psychology',
  'api-exception': 'terminal',
  'evopayd': 'account_balance',
  'hofi': 'account_balance_wallet',
  'limbo': 'shield',
  'flowing': 'paid',
  'bank-transfer': 'account_balance',
  'vanet': 'directions_car',
  'parttimejet': 'work',
}

function TechTag({ tag }: { tag: string }) {
  const Icon = techIconMap?.[tag] ?? (
    <MaterialIcon name="code" className="text-[13px]" />
  )

  return (
    <span className="flex max-w-full items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 font-code text-[10px] font-bold uppercase text-slate-700 dark:bg-white/5 dark:text-slate-300 sm:px-4">
      <span className="flex h-4 w-4 shrink-0 items-center justify-center text-[13px] text-indigo-500 dark:text-indigo-300">
        {Icon}
      </span>
      <span className="truncate">{tag}</span>
    </span>
  )
}

export function TechPills({ tags }: { tags: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {tags.map((tag) => {
        const Icon = techIconMap?.[tag] ?? <MaterialIcon name="code" />

        return (
          <span
            key={tag}
            className="group flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 transition-all hover:border-emerald-300 hover:bg-emerald-200 dark:border-secondary/20 dark:bg-secondary/10 dark:text-secondary dark:hover:bg-secondary/15"
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center text-[13px] opacity-80 transition group-hover:scale-110 group-hover:opacity-100">
              {Icon ?? <MaterialIcon name="code" className="text-[14px]" />}
            </span>
            <span className="truncate">{tag}</span>
          </span>
        )
      })}
    </div>
  )
}

export function ExperienceCard({
  item,
  active,
  onClick,
}: {
  item: DetailItem
  active?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.currentTarget.blur()
        onClick()
      }}
      className="group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent md:pl-24"
    >
      <span
        className={`absolute left-6 top-8 z-10 hidden h-4 w-4 rounded-full border-4 border-[var(--bg-color)] transition-all group-hover:scale-125 md:block ${
          active
            ? 'bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.6)]'
            : 'bg-slate-400 group-hover:bg-indigo-400 dark:bg-slate-700'
        }`}
      />

      <div className="glass-card glass-hover rounded-[2rem] p-6 md:p-10">
        <div className="mb-5 flex flex-col justify-between gap-4 md:mb-6 md:flex-row md:items-center">
          <div>
            <h3 className="mb-1 text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
              {item.title}
            </h3>
            <p className="font-medium text-indigo-600 dark:text-indigo-600">
              {item.eyebrow}
            </p>
          </div>

          <span className="w-fit rounded-full bg-slate-100 px-4 py-1.5 font-code text-xs text-slate-500 dark:bg-white/5 dark:text-slate-400">
            {item.meta.split('•')[0].trim()}
          </span>
        </div>

        <p className="mb-6 text-base leading-relaxed text-slate-600 dark:text-on-surface-variant md:mb-8 md:text-lg">
          {item.description}
        </p>

        <TechPills tags={item.tech.slice(0, 5)} />
      </div>
    </button>
  )
}

export function ProjectCard({
  project,
  large,
  onClick,
}: {
  project: DetailItem
  large?: boolean
  onClick: () => void
}) {
  if (large) {
    return (
      <button
        type="button"
        onClick={(event) => {
          event.currentTarget.blur()
          onClick()
        }}
        className="glass-card glass-hover group overflow-hidden rounded-[2rem] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 md:col-span-12 md:rounded-[2.5rem]"
      >
        <div className="flex flex-col lg:min-h-[450px] lg:flex-row">
          <div className="flex flex-col justify-center p-6 md:p-10 lg:w-3/5 lg:p-12">
            <div className="mb-5 w-fit rounded-full bg-secondary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-secondary md:mb-6">
              {project.eyebrow}
            </div>

            <h4 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white md:mb-6 md:text-4xl">
              {project.title}
            </h4>

            <p className="mb-6 text-base leading-relaxed text-slate-600 dark:text-on-surface-variant md:mb-8 md:text-lg">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <span className="flex items-center gap-2 text-sm font-bold text-secondary">
                <MaterialIcon name="verified" className="text-lg" />
                Production-grade Scale
              </span>

              <span className="hidden text-slate-300 dark:text-slate-600 sm:inline">
                |
              </span>

              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 4).map((tag) => (
                  <TechTag key={tag} tag={tag} />
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden lg:w-2/5">
            <div className="relative flex min-h-[280px] flex-col border-t border-slate-200/70 bg-[#0b1020] p-6 font-code text-xs text-slate-200 lg:h-full lg:min-h-[450px] lg:border-l lg:border-t-0 lg:p-10 dark:border-white/10 dark:bg-[#070b14]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(78,222,163,0.16),transparent_30%),radial-gradient(circle_at_18%_82%,rgba(99,102,241,0.18),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.05),transparent_45%)]" />

              <div className="relative mb-8 flex items-center gap-2 md:mb-10">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[10px] text-slate-500">terminal</span>
              </div>

              <p className="relative font-semibold text-emerald-300">
                $ curl /api/{project.id}
              </p>

              <div className="relative mt-8 space-y-2 text-slate-400">
                <p>
                  status: <span className="text-slate-200">production</span>
                </p>
                <p>
                  latency: <span className="text-slate-200">low</span>
                </p>
                <p>
                  stack:{' '}
                  <span className="text-slate-200">
                    {project.tech.slice(0, 3).join(', ')}
                  </span>
                </p>
              </div>

              <div className="relative mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-indigo-300">click card → details</p>
              </div>
            </div>
          </div>
        </div>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={(event) => {
        event.currentTarget.blur()
        onClick()
      }}
      className="glass-card glass-hover group flex flex-col justify-between rounded-[2rem] p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 md:col-span-6 md:rounded-[2.5rem] md:p-10"
    >
      <div>
        <MaterialIcon
          name={projectIconMap[project.id] ?? 'code'}
          className="mb-5 text-4xl text-indigo-600 dark:text-primary md:mb-6"
        />

        <h4 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          {project.title}
        </h4>

        <p className="leading-relaxed text-slate-600 dark:text-on-surface-variant">
          {project.description}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2.5 md:mt-10 md:gap-3">
        {project.tech.slice(0, 3).map((tag) => (
          <TechTag key={tag} tag={tag} />
        ))}
      </div>
    </button>
  )
}

export function StackGroup({
  name,
  icon,
  items,
}: {
  name: string
  icon: string
  items: readonly string[]
}) {
  return (
    <div className="glass-card rounded-3xl p-6">
      <h5 className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
        <MaterialIcon name={icon} className="text-base" />
        {name}
      </h5>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const Icon = techIconMap?.[item] ?? <MaterialIcon name="code" />

          return (
            <span
              key={item}
              className="group flex min-w-[100px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold transition-all duration-200 ease-out hover:border-indigo-400 hover:bg-indigo-500/10 dark:border-white/5 dark:bg-white/5 dark:hover:bg-indigo-500/10"
            >
              <span className="flex h-5 w-5 items-center justify-center text-[14px] text-indigo-400 transition-all group-hover:scale-110 group-hover:text-indigo-300">
                {Icon ?? <MaterialIcon name="code" className="text-[16px]" />}
              </span>

              {item}
            </span>
          )
        })}
      </div>
    </div>
  )
}