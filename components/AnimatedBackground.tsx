export function AnimatedBackground() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    left: `${(i * 17) % 100}%`,
    top: `${(i * 23) % 100}%`,
    delay: `${-(i % 7)}s`,
    size: i % 3 === 0 ? 'h-1.5 w-1.5' : 'h-1 w-1'
  }))

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-overlay absolute inset-0 opacity-40" />
      <div className="blur-blob absolute left-[-10%] top-[-10%] h-[60%] w-[60%] rounded-full bg-[#6366f1]" />
      <div className="blur-blob absolute bottom-[-10%] right-[-10%] h-[50%] w-[50%] rounded-full bg-[#4f46e5] [animation-delay:-5s]" />
      {particles.map((p, i) => (
        <span
          key={i}
          className={`particle absolute rounded-full bg-primary/60 ${p.size}`}
          style={{ left: p.left, top: p.top, animationDelay: p.delay }}
        />
      ))}
    </div>
  )
}
