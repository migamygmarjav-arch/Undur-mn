import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'md' | 'lg'
  children: ReactNode
  full?: boolean
}

const base =
  'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-2xl transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<string, string> = {
  primary: 'bg-grad-primary text-white shadow-glow hover:brightness-105',
  secondary: 'bg-violet-100 text-violet-700 hover:bg-violet-200 dark:bg-violet-500/20 dark:text-violet-300 dark:hover:bg-violet-500/30',
  ghost: 'text-ink-700 dark:text-ink-100 hover:bg-ink-100/60 dark:text-ink-100 dark:hover:bg-white/10',
  outline: 'border-2 border-violet-200 text-violet-700 hover:border-violet-400 bg-white dark:border-violet-500/40 dark:text-violet-300 dark:bg-transparent dark:hover:border-violet-400',
}

const sizes: Record<string, string> = {
  md: 'px-5 py-3 text-[15px]',
  lg: 'px-7 py-4 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  full,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${full ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
