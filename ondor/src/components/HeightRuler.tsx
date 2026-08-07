interface HeightRulerProps {
  className?: string
  vertical?: boolean
}

/** The signature brand motif: a growth-chart ruler mark, echoing the door-frame
 *  height marks parents draw on a child's growth. Used sparingly as an accent. */
export default function HeightRuler({ className = '', vertical = true }: HeightRulerProps) {
  const ticks = Array.from({ length: 9 })
  return (
    <div
      className={`flex ${vertical ? 'flex-col h-full' : 'flex-row w-full'} items-center justify-between opacity-70 ${className}`}
      aria-hidden="true"
    >
      {ticks.map((_, i) => (
        <span
          key={i}
          className="bg-gradient-to-r from-violet-400 to-sky-400 rounded-full"
          style={{
            width: vertical ? (i % 3 === 0 ? 22 : 12) : 2,
            height: vertical ? 2 : i % 3 === 0 ? 22 : 12,
            opacity: i % 3 === 0 ? 0.9 : 0.4,
          }}
        />
      ))}
    </div>
  )
}
