import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  glass?: boolean
}

export default function Card({ children, className = '', glass = false, ...rest }: CardProps) {
  return (
    <div
      className={`rounded-xl2 border border-ink-100/70 dark:border-white/10 ${
        glass ? 'bg-white/70 dark:bg-ink-800/60 backdrop-blur-xl' : 'bg-white dark:bg-ink-800'
      } shadow-card p-6 ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
