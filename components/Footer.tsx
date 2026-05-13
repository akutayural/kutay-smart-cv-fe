export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-28 text-sm text-slate-500 sm:px-6 md:px-12 md:pb-12">
      <div className="flex flex-col justify-between gap-5 border-t border-slate-200 pt-8 dark:border-white/5 md:flex-row">
        <p className="leading-relaxed">
          Built as an AI-powered Smart CV by Ahmet Kutay Ural.
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <a className="font-bold hover:text-indigo-500" href="https://github.com/akutayural" target="_blank" rel="noreferrer">GitHub</a>
          <a className="font-bold hover:text-indigo-500" href="https://linkedin.com/in/akutayural" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="font-bold hover:text-indigo-500" href="https://medium.com/@ahmetkutayural" target="_blank" rel="noreferrer">Medium</a>
          <a className="font-bold hover:text-indigo-500" href="https://dev.to/kutay_ural_ef5c4bc5277aa6" target="_blank" rel="noreferrer">Dev.to</a>
          <a className="font-bold hover:text-indigo-500" href="mailto:ahmetkutayural@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  )
}