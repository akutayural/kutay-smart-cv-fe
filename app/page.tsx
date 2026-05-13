'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { SectionHeader } from '@/components/SectionHeader'
import { ExperienceCard, ProjectCard, StackGroup, TechPills } from '@/components/Cards'
import { DetailModal } from '@/components/Modal'
import { ChatDrawer } from '@/components/ChatDrawer'
import { Footer } from '@/components/Footer'
import { MaterialIcon } from '@/components/MaterialIcon'
import { education, experiences, milestones, projects, stackGroups, type DetailItem } from '@/data/cv'

export default function Page() {
  const [selected, setSelected] = useState<DetailItem | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [expandedProjects, setExpandedProjects] = useState(false)
  const [dark, setDark] = useState(true)
  const [initialChatQuestion, setInitialChatQuestion] = useState<{
    id: number
    question: string
  } | null>(null)
  
  const openChatWithQuestion = (question: string) => {
    setInitialChatQuestion({
      id: Date.now(),
      question,
    })
    setChatOpen(true)
  }

  const visibleProjects = useMemo(
    () => (expandedProjects ? projects : projects.slice(0, 3)),
    [expandedProjects]
  )

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme')
  
    if (savedTheme === 'light') {
      setDark(false)
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
    } else {
      setDark(true)
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    }
  }, [])

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
      document.documentElement.classList.remove('dark')
    }
    window.localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    document.body.classList.toggle('modal-active', Boolean(selected) || chatOpen)
  }, [selected, chatOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null)
        setChatOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <AnimatedBackground />
      <Navbar dark={dark} onToggleTheme={() => setDark((current) => !current)} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <Hero
          onOpenChat={() => setChatOpen(true)}
          onAskQuestion={openChatWithQuestion}
        />
        <section className="border-t border-slate-200 py-16 dark:border-white/5 md:py-20" id="experience">
          <SectionHeader eyebrow="Professional Journey" title="Experience" />
          <div className="relative space-y-6 md:space-y-12 md:before:absolute md:before:bottom-4 md:before:left-[31px] md:before:top-4 md:before:w-[2px] md:before:timeline-line">
            {experiences.map((item, index) => (
              <ExperienceCard
                key={item.id}
                item={item}
                active={index === 0}
                onClick={() => setSelected(item)}
              />
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200 py-16 dark:border-white/5 md:py-24" id="projects">
          <div className="mb-10 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div className="flex-1">
              <div className="mb-3 flex items-center gap-3">
                <p className="font-code text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-600/90 dark:text-primary sm:text-[11px] sm:tracking-[0.3em]">
                  Portfolio Highlights
                </p>
                <div className="h-px flex-1 bg-indigo-200/70 dark:bg-white/10" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Featured Projects
              </h2>
            </div>

            <a
              className="flex w-fit shrink-0 items-center gap-2 text-sm font-bold text-indigo-600 hover:underline dark:text-primary"
              href="https://github.com/akutayural"
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub <MaterialIcon name="open_in_new" className="text-sm" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                large={index === 0}
                onClick={() => setSelected(project)}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center md:mt-16">
            <button
              className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-slate-100 px-8 py-4 font-bold text-slate-900 transition-all hover:bg-slate-200 sm:w-auto md:px-10 dark:border-white/10 dark:bg-surface-container-high dark:text-white"
              onClick={() => setExpandedProjects((current) => !current)}
            >
              <span>{expandedProjects ? 'Show Less' : 'Load More Projects'}</span>
              <MaterialIcon name={expandedProjects ? 'expand_less' : 'expand_more'} />
            </button>
          </div>
        </section>

        <section className="border-t border-slate-200 py-16 dark:border-white/5 md:py-24" id="skills">
          <SectionHeader eyebrow="Core Competencies" title="The Stack" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {stackGroups.map(([name, icon, items]) => (
              <StackGroup key={name} name={name} icon={icon} items={items} />
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200 py-16 dark:border-white/5 md:py-24" id="education">
          <SectionHeader eyebrow="Academic Foundation" title="Education" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {education.map((item) => (
              <article key={item.title} className="glass-card glass-hover rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-10">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
                  <div>
                    <h4 className="mb-1 text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                      {item.title}
                    </h4>
                    <p className="font-medium text-indigo-600 dark:text-indigo-400">{item.school}</p>
                  </div>
                  <span className="w-fit whitespace-nowrap rounded-full bg-slate-100 px-4 py-1.5 font-code text-xs text-slate-500 dark:bg-white/5 dark:text-slate-400">
                    {item.dates}
                  </span>
                </div>

                <p className="mb-6 leading-relaxed text-slate-600 dark:text-on-surface-variant">
                  {item.body}
                </p>

                <TechPills tags={item.tags} />
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200 py-16 dark:border-white/5 md:py-24" id="achievements">
          <SectionHeader eyebrow="Impact & Recognition" title="Key Milestones" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {milestones.map((milestone) => {
              const Comp = milestone.href ? 'a' : 'div'

              return (
                <Comp
                  key={milestone.title}
                  href={milestone.href}
                  target={milestone.href ? '_blank' : undefined}
                  rel={milestone.href ? 'noreferrer' : undefined}
                  className="glass-card glass-hover flex min-h-[190px] flex-col justify-between rounded-3xl p-6 md:min-h-[210px] md:p-8"
                >
                  <div>
                    <div className="mb-6 flex items-start justify-between">
                      <MaterialIcon name={milestone.icon} className="text-3xl text-indigo-600 dark:text-primary" />
                      {milestone.href ? (
                        <MaterialIcon name="open_in_new" className="text-xl text-slate-400 transition-colors" />
                      ) : null}
                    </div>

                    <h4 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                      {milestone.title}
                    </h4>

                    <p className="text-sm leading-relaxed text-slate-600 dark:text-on-surface-variant">
                      {milestone.text}
                    </p>
                  </div>
                </Comp>
              )
            })}
          </div>
        </section>

        <section className="py-20 md:py-32" id="cv">
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-8 text-center md:rounded-[3rem] md:p-28">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/10 to-violet-500/10" />

            <h2 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:mb-8 md:text-7xl">
              Ready to collaborate?
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-base font-light text-slate-500 dark:text-slate-400 md:mb-16 md:text-xl">
              Download my detailed technical CV for the full history or reach out directly to discuss potential roles and projects.
            </p>

            <div className="flex flex-col justify-center gap-4 md:flex-row md:gap-6">
              <a
                className="flex items-center justify-center gap-3 rounded-full bg-slate-900 px-8 py-4 text-base font-bold text-white shadow-xl transition-all hover:scale-105 md:px-12 md:py-5 md:text-lg dark:bg-white dark:text-background"
                href="/Kutay-2026-CV.pdf"
              >
                <MaterialIcon name="download" /> Download PDF
              </a>

              <a
                className="flex items-center justify-center gap-3 rounded-full border border-slate-900/20 bg-transparent px-8 py-4 text-base font-bold text-slate-900 transition-all hover:bg-slate-900/5 md:px-12 md:py-5 md:text-lg dark:border-white/20 dark:text-white dark:hover:bg-white/5"
                href="mailto:ahmetkutayural@gmail.com"
              >
                <MaterialIcon name="mail" /> Contact Directly
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <button
        className="group fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-2xl transition-all hover:bg-indigo-500 active:scale-95 md:bottom-8 md:right-8 md:gap-3 md:px-8 md:py-4 md:text-base"
        onClick={() => setChatOpen(true)}
      >
        <MaterialIcon name="smart_toy" className="transition-transform group-hover:rotate-12" />
        <span>Ask AI CV</span>
      </button>

      <ChatDrawer
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        initialQuestion={initialChatQuestion}
        onInitialQuestionHandled={() => setInitialChatQuestion(null)}
      />
      <DetailModal item={selected} onClose={() => setSelected(null)} />
    </>
  )
}