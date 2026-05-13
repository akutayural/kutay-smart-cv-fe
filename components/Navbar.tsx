'use client'

import { navItems } from '@/data/cv'
import { MaterialIcon } from './MaterialIcon'

export function Navbar({ dark, onToggleTheme }: { dark: boolean; onToggleTheme: () => void }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/50 bg-white/55 shadow-[0_8px_32px_rgba(15,23,42,0.04)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/45 dark:border-white/5 dark:bg-background/45 dark:shadow-none">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8 md:py-5">
        <a className="text-lg font-bold tracking-tighter text-slate-950 dark:text-white md:text-xl" href="#">
          A. Kutay Ural
        </a>

        <div className="hidden items-center gap-8 text-xs font-medium uppercase tracking-widest md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button
            className="rounded-full p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-white dark:hover:bg-white/10"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            <MaterialIcon name={dark ? 'light_mode' : 'dark_mode'} className="text-[21px]" />
          </button>

          <a
            href="/Kutay-2026-CV.pdf"
            className="rounded-full bg-indigo-100 px-3 py-2 text-[10px] font-bold text-indigo-700 shadow-lg shadow-indigo-500/10 transition-all hover:bg-indigo-200 md:px-6 md:py-2.5 md:text-[11px] dark:bg-primary dark:text-on-primary dark:shadow-primary/20 dark:hover:brightness-110"
          >
            CV
            <span className="hidden md:inline"> Download</span>
          </a>
        </div>
      </div>

      <div className="scrollbar-hide flex gap-5 overflow-x-auto border-t border-slate-200/60 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 md:hidden dark:border-white/5 dark:text-slate-400">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="shrink-0 hover:text-indigo-600 dark:hover:text-white">
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}